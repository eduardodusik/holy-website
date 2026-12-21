# Holy web

Mobile-first product site for Holy, the iPhone app for learning English through Bible passages and everyday stories. This standalone Next.js project includes its media and links directly to the Brazilian App Store.

## Local preview

Use Node 22.13 or newer. No database or server credentials are required.

```sh
npm ci
npm run dev
```

Open [the local site](http://localhost:3000). For a local build with the opt-in prompt, use the instructions under Instagram and PostHog.

## What ships

- The static home page opens with the last pizza slice from the beginner story. Cut it, pick Jo or Nico, build an offer for that guest and try the Peter and Jo questions. The page also includes the Samuel short, a phrase builder, audio, a bilingual psalm, a draggable backpack, a sticker album and a FAQ. A tap or keyboard action works for each gesture. Walkthroughs are silent and optional. Sound requires an explicit action. A correct first offer shows the same foil seal as the album. The album is a standalone sample, so anyone can place the seal, even after a retry or a skipped exercise. All demo state stays in memory.
- All four home page download links and the support link use the same [Apple campaign](https://appstoreconnect.apple.com/apps/6847308615/analytics/acquisition/campaigns), `holy_site`. The App Store link is server-rendered and works with JavaScript disabled or consent refused. No visitor-specific values enter it. The former signup endpoint returns 410 and discards incoming requests. See [former registrations](docs/waitlist.md).
- `/privacidade`, `/termos` and `/suporte` are public routes. The shared provider details, regional price assumptions and privacy controls must match the release. See [policy checks and App Store Connect handoff](docs/policies.md).
- `lib/site.ts` supplies the title, description, canonical origin, FAQs and JSON-LD for the app, website and FAQ. The FAQ text comes from the same source as the visible questions. The sitemap includes all four HTML routes. Open Graph and Twitter use the local [share image](public/compartilhar.jpg). See [artwork, voice and video sources](docs/artwork.md).

## Instagram and PostHog

Use [this bio link](https://www.theholy.app/?utm_source=instagram&utm_medium=social&utm_campaign=holy_launch&utm_content=bio) for the launch. For Stories or Reels change only `utm_content` to `stories` or `reels`. Add future campaign labels in [the allowlist](lib/attribution.ts). Unknown or repeated tags leave the visit unattributed. Never put personal information in campaign links.

Open [Holy · Site e Instagram](https://us.posthog.com/project/104511/dashboard/2540264) for the visit-to-click funnel, daily activity and clicks by placement and button. All seven charts use `holy_source = web_v1`. The [iPhone dashboard](https://us.posthog.com/project/104511/dashboard/2539817) uses `ios_v1`. Reloading and opting in again creates a new visit.

| Event | When it fires |
| --- | --- |
| `$pageview` | The visitor allows measurement on the home page. |
| `web_app_store_clicked` | A consenting visitor clicks a download link on the home page. `button_location` is one of `header`, `hero`, `album`, or `closing`. |

Use [App Store Connect](https://appstoreconnect.apple.com/apps/6847308615/analytics/acquisition/campaigns) for downloads and subscriptions. A click is only an intent signal. Apple reports aggregate results for the whole site after its [campaign thresholds](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/) are met. There is no join between the web visit, an Apple account and an iOS user. The support page uses no PostHog instrumentation.

Set the production-only Vercel variables `POSTHOG_HOST` (HTTPS ingestion origin) and `POSTHOG_PROJECT_TOKEN` (Holy public project token) and rebuild. Missing configuration disables the prompt and endpoint. Previews stay off. The server sends [anonymous events](https://posthog.com/docs/data/anonymous-vs-identified-events) through the same capture API as the app. Never use a personal key. To turn off the feature remove either variable and redeploy.

To test consent locally without sending traffic to PostHog, run the commands below. Browser tests intercept event requests. Unit tests verify the outbound payload. Verify the first real opt-in on the site dashboard after rollout.

```sh
POSTHOG_HOST=http://127.0.0.1:3242 POSTHOG_PROJECT_TOKEN=mock-local npm run build
npm run test:e2e
```

## Verify

```sh
npx playwright install chromium webkit
make test
```

The Make target runs ESLint, TypeScript, Node tests, a production build and Playwright in desktop Chromium and compact WebKit. The browser suite uses port 3221 and intercepts analytics. Opt-in tests require the local configuration above.

## Vercel

Use the repository root and Next.js defaults. The canonical production origin is `https://www.theholy.app`. Check the legal links, App Store campaign parameters, opt-in controls and social preview after deployment.
