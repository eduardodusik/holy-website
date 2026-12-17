import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "../app/api/waitlist/route";
import { normalizeEmail } from "../lib/waitlist";

const email = "jo+holy@example.com";
const url = "https://example.test/api/waitlist";
const body = JSON.stringify({ email });
const secret = "sb_secret_example";
const project = "https://database.example.test";

test.beforeEach(() => {
  process.env.SUPABASE_URL = project;
  process.env.SUPABASE_SECRET_KEY = secret;
});

function send(payload = body, headers: Record<string, string> = {}) {
  return POST(new Request(url, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8", ...headers },
    body: payload,
  }));
}

test("preserves plus tags and rejects malformed email addresses", () => {
  assert.equal(normalizeEmail("  Jo+Holy@Example.COM "), email);
  for (const value of [
    null, [email], "", "missing@domain", "a@@b.c", "a@-host.com", "a@b..c",
    ".a@b.c", "a.@b.c", "a..b@c.d", "a@b.c\nother", "a".repeat(65) + "@example.com",
    "a@" + "b".repeat(64) + ".com", "a@" + ("b".repeat(62) + ".").repeat(4) + "com",
  ]) {
    assert.equal(normalizeEmail(value), null);
  }
});

test("retries submit only the normalized address and have identical public responses", async (t) => {
  const rpc = t.mock.method(globalThis, "fetch", async (input: URL, init: RequestInit) => {
    assert.equal(input.href, project + "/rest/v1/rpc/join_waitlist");
    assert.equal(init.method, "POST");
    assert.equal(init.redirect, "error");
    const headers = new Headers(init.headers);
    assert.equal(headers.get("apikey"), secret);
    assert.equal(headers.has("authorization"), false);
    assert.deepEqual(JSON.parse(String(init.body)), { p_email: email });
    return new Response(null, { status: 204 });
  });

  for (const address of [" Jo+Holy@Example.com ", email]) {
    const response = await send(JSON.stringify({ email: address, website: "", name: "ignored" }));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.deepEqual(await response.json(), { ok: true });
  }
  assert.equal(rpc.mock.callCount(), 2);
});

test("filters malformed, oversized, cross-site and bot submissions before storage", async (t) => {
  const rpc = t.mock.method(globalThis, "fetch", () => new Response(null, { status: 204 }));
  assert.equal((await send(body, { "content-type": "text/plain" })).status, 415);
  assert.equal((await send(body, { "sec-fetch-site": "cross-site" })).status, 403);
  assert.equal((await send(body, { origin: "https://elsewhere.example" })).status, 403);
  assert.equal((await send("{")).status, 400);
  assert.equal((await send("null")).status, 400);
  assert.equal((await send(JSON.stringify({ email: "abc" }))).status, 400);
  assert.equal((await send(body, { "content-length": "2048" })).status, 413);
  assert.equal((await send("ã".repeat(600))).status, 413);
  const bot = await send(JSON.stringify({ email, website: "https://example.com" }));
  assert.equal(bot.status, 200);
  assert.deepEqual(await bot.json(), { ok: true });
  assert.equal(rpc.mock.callCount(), 0);
});

test("does not report success for storage errors or missing configuration", async (t) => {
  const rpc = t.mock.method(globalThis, "fetch", () => new Response(email, { status: 500 }));
  const client = { "x-vercel-forwarded-for": "192.0.2.1" };
  const response = await send(body, client);
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { ok: false });

  rpc.mock.mockImplementation(() => { throw new Error("offline"); });
  assert.equal((await send(body, client)).status, 503);
  delete process.env.SUPABASE_SECRET_KEY;
  assert.equal((await send(body, client)).status, 503);
  assert.equal(rpc.mock.callCount(), 2);
});

test("temporary burst limit is scoped to one client and expires", async (t) => {
  let now = 1_800_000_000_000;
  t.mock.method(Date, "now", () => now);
  const rpc = t.mock.method(globalThis, "fetch", () => new Response(null, { status: 204 }));
  const client = { "x-vercel-forwarded-for": "192.0.2.2" };
  for (let attempt = 0; attempt < 10; attempt++) {
    assert.equal((await send(body, client)).status, 200);
  }
  const limited = await send(body, client);
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get("retry-after"), "60");
  assert.equal(rpc.mock.callCount(), 10);
  assert.equal((await send(body, { "x-vercel-forwarded-for": "192.0.2.3" })).status, 200);
  now += 60_000;
  assert.equal((await send(body, client)).status, 200);
});
