import { isRateLimited, joinWaitlist, normalizeEmail } from "../../../lib/waitlist";

const maxBytes = 1024;

function reply(status: number) {
  const headers = new Headers({ "Cache-Control": "no-store" });
  if (status === 429) headers.set("Retry-After", "60");
  return Response.json({ ok: status === 200 }, { status, headers });
}

async function readBody(request: Request): Promise<unknown> {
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

export async function POST(request: Request) {
  const { headers } = request;
  const site = headers.get("sec-fetch-site");
  const origin = headers.get("origin");
  if (site && site !== "same-origin") return reply(403);
  if (!site && origin && origin !== new URL(request.url).origin) return reply(403);
  if (headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return reply(415);
  }
  if (isRateLimited(headers)) return reply(429);

  const body = await readBody(request).catch(() => null);
  if (body instanceof Response) return body;
  if (!body || typeof body !== "object") return reply(400);
  if ("website" in body && body.website) return reply(200);

  const email = normalizeEmail("email" in body && body.email);
  if (!email) return reply(400);

  return reply((await joinWaitlist(email)) ? 200 : 503);
}
