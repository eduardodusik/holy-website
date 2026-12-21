import { appStoreCampaign, isPlacement, instagramLaunch, isWebEvent } from "../../../lib/attribution";
import { createRateLimiter, readBody } from "../../../lib/requests";
import { origin } from "../../../lib/site";
import { webMeasurement } from "../../../lib/web-measurement";

const isRateLimited = createRateLimiter(60);
const visitId = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

function reply(status: number) {
  return new Response(null, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const config = webMeasurement();
  if (!config) return reply(404);
  const { headers } = request;
  const site = headers.get("sec-fetch-site");
  if (site ? site !== "same-origin" : headers.get("origin") !== new URL(request.url).origin) {
    return reply(403);
  }
  if (headers.get("content-type") !== "application/json") return reply(415);
  if (isRateLimited(headers)) return reply(429);
  const body = await readBody(request, reply).catch(() => null);
  if (body instanceof Response) return body;
  if (!body || typeof body !== "object" || !("visit" in body && "placement" in body)) return reply(400);

  const { visit, placement, ...action } = body;
  if (!isWebEvent(action) || !isPlacement(placement) ||
      typeof visit !== "string" || !visitId.test(visit)) return reply(400);

  // Match the iOS client's capture API. Construct every property here, including
  // the canonical page URL. Do not forward the browser's headers or query string.
  const properties = {
    holy_source: "web_v1",
    distinct_id: "web:" + visit,
    $session_id: visit,
    $process_person_profile: false,
    $geoip_disable: true,
    $current_url: origin + "/",
    $host: new URL(origin).host,
    $pathname: "/",
    ...(action.event === "web_app_store_clicked"
      ? { button_location: action.button_location, app_store_campaign: appStoreCampaign }
      : {}),
    ...(placement === "untagged" ? {} : { ...instagramLaunch, utm_content: placement }),
  };

  try {
    const result = await fetch(config.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ api_key: config.token, event: action.event, properties }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(2500),
    });
    return reply(result.ok ? 204 : 502);
  } catch {
    return reply(502);
  }
}
