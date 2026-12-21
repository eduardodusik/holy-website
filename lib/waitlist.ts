const label = /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/;
const localPart = /^[a-z\d!#$%&'*+/=?^_`{|}~.-]{1,64}$/;

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;

  const email = value.trim().toLowerCase();
  const [local, domain, extra] = email.split("@");
  if (!local || !domain || extra !== undefined || email.length > 254) return null;
  if (!localPart.test(local) || local.startsWith(".") || local.endsWith(".") || local.includes("..")) {
    return null;
  }

  const labels = domain.split(".");
  return labels.length >= 2 && labels.every((part) => label.test(part)) ? email : null;
}

export async function joinWaitlist(email: string): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return false;

  try {
    const endpoint = new URL("/rest/v1/rpc/join_waitlist", url);
    const local = ["127.0.0.1", "localhost", "[::1]"].includes(endpoint.hostname);
    if (endpoint.protocol !== "https:" && !(local && endpoint.protocol === "http:")) return false;

    const headers = new Headers({ apikey: key, "Content-Type": "application/json" });
    // Only legacy service_role keys are JWTs.
    if (key.startsWith("eyJ")) headers.set("Authorization", "Bearer " + key);

    const result = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({ p_email: email }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(5_000),
    });

    // PostgREST returns 204 only after the void RPC has completed.
    return result.status === 204;
  } catch {
    // Supabase errors can include the submitted email. Keep them out of logs and responses.
    return false;
  }
}
