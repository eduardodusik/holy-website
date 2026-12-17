# Holy waitlist

The form sends JSON to `POST /api/waitlist`. The server trims and lowercases the email, preserves plus tags and asks Supabase to save it. The only stored fields are `email` and `created_at`. Repeated requests preserve the original signup date. This endpoint does not send invitations or create Holy accounts.

## Run locally

Use Node 22, Docker and Supabase CLI 3.5 or later from this repository. The `holy-web` stack uses its own ports, separate from the iOS app. Use a trusted network and synthetic addresses for local checks.

```sh
npm ci
supabase start >/dev/null
supabase test db
supabase db lint
npm test
SUPABASE_URL=http://127.0.0.1:57421 \
SUPABASE_SECRET_KEY="$(supabase status -o json | node -p 'JSON.parse(require("fs").readFileSync(0,"utf8")).SECRET_KEY')" \
npm run dev
```

Submit `jo+test@example.com` twice through the form, once with mixed case. Check for one row in the disposable database.

```sh
docker exec supabase_db_holy-web psql -U postgres -c \
  "select count(*) from public.waitlist where email = 'jo+test@example.com'"
```

Use `supabase stop` when done. The local stack keeps its data unless you explicitly discard it with `supabase stop --project-id holy-web --no-backup`.

## Configure a deployment

1. Pick a dedicated Supabase project for the website. Confirm the project reference in the dashboard. Keep real signups separate from preview and development data.
2. In that project's SQL editor, run the entire [waitlist migration](../supabase/migrations/20261217000000_create_waitlist.sql) once. Keep the Data API enabled for the `public` schema. Row level security stays enabled with no client policies. Only the server API role may write via the RPC. It cannot list signups through the Data API.
3. In Vercel, set `SUPABASE_URL` to the project's HTTPS origin and `SUPABASE_SECRET_KEY` to a dedicated [Supabase server key](https://supabase.com/docs/guides/api/api-keys). Use the `sb_secret_` format. Legacy `service_role` JWTs also work. Keep both variables server-side. Never use a `NEXT_PUBLIC_` prefix. Use separate credentials for previews or leave those variables unset.
4. If either variable is missing at build time on Vercel, the site offers a mailto link to the support inbox. The visitor must send the message themselves. Requests sent by email require manual handling and do not create a Supabase row.
5. Redeploy. Confirm a submission with a controlled test address appears exactly once in the Supabase dashboard. Only authorized project administrators should access the list. Remove test entries, handle opt-outs and delete the list when invitations are complete.

## Runtime behavior

- The browser sends `{"email":"jo@example.com","website":""}`. The optional `website` field is a bot trap. A populated trap returns the same `200 {"ok":true}` as a new or duplicate signup and does not write a row.
- Invalid JSON or email returns 400. Cross-site browser submissions, payloads over 1 KiB and unsupported media types return 403, 413 and 415 respectively.
- Ten requests per [client IP](https://vercel.com/docs/headers/request-headers#x-vercel-forwarded-for) per calendar minute are allowed in each running instance. A burst returns 429 with `Retry-After: 60`. Counters live only in process memory and may reset on a cold start. For a wider campaign, add an edge rate limit to this route in Vercel Firewall.
- Missing credentials, timeouts or a failed write return 503. Retrying is safe. The endpoint returns no database detail or submitted email to the browser. Keep request bodies and credentials out of logs.
