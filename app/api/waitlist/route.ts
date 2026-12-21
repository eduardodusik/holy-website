// Older pages may still have the form open. Never read, store or forward the submission.
export function POST() {
  return new Response(null, { status: 410, headers: { "Cache-Control": "no-store" } });
}
