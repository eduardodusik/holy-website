const maxBytes = 1024;

export async function readBody(request: Request, reply: (status: number) => Response): Promise<unknown> {
  if (Number(request.headers.get("content-length")) > maxBytes) return reply(413);
  if (!request.body) return reply(400);

  // Bound chunked requests too, before parsing the payload.
  const reader = request.body.getReader();
  const buffer = new Uint8Array(maxBytes);
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (size + value.byteLength > maxBytes) {
      await reader.cancel();
      return reply(413);
    }
    buffer.set(value, size);
    size += value.byteLength;
  }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, size)));
}

// Vercel can run several instances. Keep this burst limit local and bounded.
export function createRateLimiter(limit: number) {
  const attempts = new Map<string, number>();
  let minute = 0;

  return function isRateLimited(headers: Headers): boolean {
    const current = Math.floor(Date.now() / 60_000);
    if (current !== minute) {
      attempts.clear();
      minute = current;
    }

    const client = headers.get("x-vercel-forwarded-for") ?? headers.get("x-forwarded-for") ?? "local";
    const count = attempts.get(client) ?? 0;
    if (count >= limit || (!count && attempts.size >= 4096)) return true;

    attempts.set(client, count + 1);
    return false;
  };
}
