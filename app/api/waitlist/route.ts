import { createRateLimiter, readBody } from "../../../lib/requests";
import { joinWaitlist, normalizeEmail } from "../../../lib/waitlist";

const isRateLimited = createRateLimiter(10);

function reply(status: number) {
  const headers = new Headers({ "Cache-Control": "no-store" });
  if (status === 429) headers.set("Retry-After", "60");
  return Response.json({ ok: status === 200 }, { status, headers });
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

  const body = await readBody(request, reply).catch(() => null);
  if (body instanceof Response) return body;
  if (!body || typeof body !== "object") return reply(400);
  if ("website" in body && body.website) return reply(200);

  const email = normalizeEmail("email" in body && body.email);
  if (!email) return reply(400);

  return reply((await joinWaitlist(email)) ? 200 : 503);
}
