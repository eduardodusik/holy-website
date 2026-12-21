# Former invitation registrations

The public waitlist is closed. All download buttons now open the App Store. `POST /api/waitlist` returns 410 without reading the request body or contacting a database. No Supabase credentials are required for the site.

The former form collected a normalized email address and signup time. The email fallback let visitors request an invitation directly. Neither path created an app account. The existing Supabase migration and database tests remain for historical deployments. Do not apply an old migration to a new environment to run the website.

Requests to remove previous registrations go through [Holy support](https://www.theholy.app/suporte#sair-da-lista). Handle previous invitation requests separately from app account deletion and Apple subscriptions. Do not use prior addresses for advertising or analytics.
