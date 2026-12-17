#!/bin/sh
set -eu

# Use only the separate CLI stack configured in supabase/config.jsonc.
supabase start >/dev/null
export SUPABASE_URL=http://127.0.0.1:57421
SUPABASE_SECRET_KEY=$(supabase status -o json | node -e '
  const local = JSON.parse(require("node:fs").readFileSync(0, "utf8"));
  if (local.API_URL !== process.env.SUPABASE_URL || !local.SECRET_KEY) {
    throw Error("Expected the local holy-web Supabase project.");
  }
  process.stdout.write(local.SECRET_KEY);
')
export SUPABASE_SECRET_KEY
exec npm run dev -- --hostname 127.0.0.1 --port 3220
