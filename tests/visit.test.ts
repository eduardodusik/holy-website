import assert from "node:assert/strict";
import test from "node:test";
import { v7 } from "uuid";
import { POST } from "../app/api/visit/route";
import { POST as retiredForm } from "../app/api/waitlist/route";
import { downloadLocations, instagramLaunch, placementFor } from "../lib/attribution";
import { origin } from "../lib/site";

const visit = v7();
const data = { event: "$pageview", visit, placement: "bio" };
const collector = "http://127.0.0.1:3242";
const url = "https://www.theholy.app/api/visit";
const campaign = "?utm_source=instagram&utm_medium=social&utm_campaign=holy_launch&utm_content=bio";

test.beforeEach(() => {
  delete process.env.VERCEL_ENV;
  process.env.POSTHOG_HOST = collector;
  process.env.POSTHOG_PROJECT_TOKEN = "mock-local";
});

function send(body: unknown, headers: Record<string, string> = {}) {
  return POST(new Request(url, {
    method: "POST",
    headers: { "content-type": "application/json", "sec-fetch-site": "same-origin", ...headers },
    body: JSON.stringify(body),
  }));
}

test("only unambiguous, published tags match a placement", () => {
  assert.equal(placementFor(campaign + "&igsh=private&fbclid=private"), "bio");
  assert.equal(placementFor(campaign.replace("bio", "stories")), "stories");
  for (const search of ["", campaign + "&utm_content=bio", campaign.replace("social", "paid"),
    campaign.replace("bio", "jo%40example.com"), campaign + "&utm_source=instagram"]) {
    assert.equal(placementFor(search), "untagged");
  }
});

test("only the visit, approved events and known campaign reach the collector", async (t) => {
  const capture = t.mock.method(globalThis, "fetch", async () => new Response("ok"));
  for (const button of [null, ...downloadLocations]) {
    const event = button ? "web_app_store_clicked" : "$pageview";
    const result = await send({ ...data, event, ...(button ? { button_location: button } : {}) }, {
      "x-forwarded-for": "192.0.2.9", referer: url + "?fbclid=secret", cookie: "session=private",
    });
    assert.equal(result.status, 204);
    const [endpoint, init] = capture.mock.calls.at(-1)!.arguments as unknown as [URL, RequestInit];
    assert.equal(endpoint.href, collector + "/i/v0/e/");
    assert.equal(init.redirect, "error");
    assert.deepEqual(init.headers, { "Content-Type": "application/json" });
    assert.deepEqual(JSON.parse(String(init.body)), {
      api_key: "mock-local", event,
      properties: {
        holy_source: "web_v1", distinct_id: "web:" + visit, $session_id: visit,
        $process_person_profile: false, $geoip_disable: true,
        $host: new URL(origin).host, $pathname: "/", $current_url: origin + "/",
        ...instagramLaunch, utm_content: "bio",
        ...(button ? { button_location: button, app_store_campaign: "holy_site" } : {}),
      },
    });
  }
  await send({ ...data, placement: "untagged" });
  const args: unknown[] = capture.mock.calls.at(-1)!.arguments;
  assert.doesNotMatch(String((args[1] as RequestInit).body), /utm_/);
});

test("rejects arbitrary properties, cross-site and oversized input, and disabled environments", async (t) => {
  const capture = t.mock.method(globalThis, "fetch", async () => new Response("ok"));
  for (const bad of [null, {}, { ...data, holy_source: "ios_v1" }, { ...data, event: "trial_started" },
    { ...data, event: "web_app_store_clicked" },
    { ...data, event: "web_app_store_clicked", button_location: "jo@example.com" },
    { ...data, event: "web_app_store_clicked", button_location: "hero", extra: true },
    { ...data, event: "web_waitlist_accepted" }, { ...data, event: "web_invite_opened" },
    { ...data, event: "web_invite_email_clicked" }, { ...data, button_location: "hero" },
    { ...data, placement: "jo@example.com" }, { ...data, visit: "user123" }]) {
    assert.equal((await send(bad)).status, 400);
  }
  assert.equal((await send(data, { "sec-fetch-site": "cross-site" })).status, 403);
  assert.equal((await send(data, { "content-type": "text/plain" })).status, 415);
  assert.equal((await send("ã".repeat(600))).status, 413);
  process.env.POSTHOG_HOST = "https://collector.example.com";
  assert.equal((await send(data)).status, 404);
  process.env.VERCEL_ENV = "preview";
  assert.equal((await send(data)).status, 404);
  process.env.VERCEL_ENV = "production";
  delete process.env.POSTHOG_PROJECT_TOKEN;
  assert.equal((await send(data)).status, 404);
  assert.equal(capture.mock.callCount(), 0);
});

test("production failures return no provider body and never retry", async (t) => {
  process.env.POSTHOG_HOST = "https://collector.example.com";
  process.env.VERCEL_ENV = "production";
  const capture = t.mock.method(globalThis, "fetch", async () => new Response("private", { status: 429 }));
  const result = await send(data);
  assert.equal(result.status, 502);
  assert.equal(await result.text(), "");
  capture.mock.mockImplementation(async () => { throw new Error("offline"); });
  assert.equal((await send(data)).status, 502);
  assert.equal(capture.mock.callCount(), 2);
});

test("the retired form never reads data or forwards a signup", async t => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => new Response("unexpected"));
  const res = retiredForm();
  assert.equal(res.status, 410);
  assert.equal(await res.text(), "");
  assert.equal(fetchMock.mock.callCount(), 0);
});
