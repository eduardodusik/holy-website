# Holy web

Mobile-first product site and invitation list for Holy, the iPhone app for learning English through Bible passages and everyday stories. This standalone Next.js project contains its own media and Supabase migration. It does not require an iOS checkout.

## Local preview

Install Node 22.13 or newer, Docker and the Supabase CLI. Run these commands from this repository.

```sh
npm ci
npm run dev:local
```

Open [the local site](http://127.0.0.1:3220). The script starts a separate `holy-web` Supabase stack, verifies the local API origin, and injects its server key for this process. Stop Next with Ctrl+C. Run `supabase stop` here to stop just this stack and preserve its local data.

For UI work alone, use `npm run dev`. If credentials are missing, submissions return an error. The UI only shows confirmation after the server accepts a signup.

## What ships

- The static home page opens with the last pizza slice from the beginner story. Cut it, pick Jo or Nico, build an offer for that guest and try the Peter and Jo questions. The page also includes the Samuel short, a phrase builder, audio, a bilingual psalm, a draggable backpack, a sticker album and a FAQ. A tap or keyboard action works for each gesture. Walkthroughs are silent and optional. Sound requires an explicit action. A correct first offer shows the same foil seal as the album. The album is a standalone sample, so anyone can place the seal, even after a retry or a skipped exercise. All demo state stays in memory.
- The invitation form posts to `/api/waitlist`. A database function deduplicates normalized email addresses. Anonymous users cannot read or write the list. This site does not send invitations or create app accounts. See [waitlist setup and data handling](docs/waitlist.md).
- `/privacidade`, `/termos` and `/suporte` are public routes. The shared provider details, regional price assumptions and privacy controls must match the release. See [policy checks and App Store Connect handoff](docs/policies.md).
- `lib/site.ts` supplies the title, description, canonical origin, FAQs and JSON-LD for the app, website and FAQ. The FAQ text comes from the same source as the visible questions. The sitemap includes all four HTML routes. Open Graph and Twitter use the local [share image](public/compartilhar.jpg). See [artwork, voice and video sources](docs/artwork.md).

## Instagram and PostHog

Use [this bio link](https://www.theholy.app/?utm_source=instagram&utm_medium=social&utm_campaign=holy_launch&utm_content=bio) for the launch. For Stories or Reels change only `utm_content` to `stories` or `reels`. Add future campaign labels in [the allowlist](lib/attribution.ts). Unknown or repeated tags leave the visit unattributed. Never put personal information in campaign links.

Open [Holy · Site e Instagram](https://us.posthog.com/project/104511/dashboard/2540264) to see the bio funnel, daily activity and visits by placement. All four charts require `holy_source = web_v1`. The [iPhone dashboard](https://us.posthog.com/project/104511/dashboard/2539817) requires `ios_v1`. Always select a source in new reports. Unfiltered project totals include both. Each web ID counts one consenting visit. Reloading and opting in again creates a new visit. There is no identity link to iOS or download attribution.

| Event | When it fires |
| --- | --- |
| `$pageview` | The visitor allows measurement on the home page. |
| `web_invite_opened` | An invitation dialog opens. |
| `web_invite_email_clicked` | The visitor clicks the mail link. Only the recipient can confirm delivery. |
| `web_waitlist_accepted` | The waitlist form receives a successful response. Existing addresses can also succeed. |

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
supabase test db
supabase db lint
```

The Make target runs ESLint, TypeScript, Node tests, a production build and Playwright in desktop Chromium and compact WebKit. The browser suite uses a separate port (3221) and intercepts the waitlist endpoint. The two Supabase commands use the local stack. For a real form submission with a synthetic address, follow the [local checklist](docs/waitlist.md#run-locally).

## Vercel

Use the repository root and Next.js defaults. Set `SITE_URL` to the final HTTPS origin before building. The proposed custom domain is `https://theholy.app`. The default origin falls back to the project's Vercel production URL if present and then to the proposed domain. Apply the SQL migration in the chosen Supabase project and configure server-only environment variables as described in the [deployment instructions](docs/waitlist.md#configure-a-deployment). Verify the legal and support checklist before accepting signups and again before enabling paid plans. Check the final URLs and social preview after deployment. Publishing, updating app links and inviting testers are separate operations.
