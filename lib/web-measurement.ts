// Server only. No production project traffic from preview builds or local tools.
export function webMeasurement() {
  const token = process.env.POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.POSTHOG_HOST?.trim();
  if (!token || !host || !URL.canParse(host)) return null;

  const url = new URL(host);
  const production = process.env.VERCEL_ENV === "production";
  const local = !process.env.VERCEL_ENV && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (!(local || (production && url.protocol === "https:"))) return null;

  return { token, endpoint: new URL("/i/v0/e/", url) };
}
