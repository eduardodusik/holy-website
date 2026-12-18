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
