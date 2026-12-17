export function HandDemo({ step, pulse = step }: { step: number | string; pulse?: number | string }) {
  return (
    <div aria-hidden="true" data-first={pulse === 0 ? "" : undefined} className={"demo-hand step-" + step}>
      <span key={pulse} className="tap" />
      <svg viewBox="0 0 64 72" width="56" height="63">
        <g fill="#fff8ed" stroke="#301b13" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 41 16 9C16 1 28 1 28 9L29 28C29 20 41 21 41 29 43 23 52 26 52 33 56 29 62 32 61 41L59 52Q58 57 52 63L27 65C20 61 17 55 12 51L3 40C-1 33 7 29 13 35Z" />
          <path d="M29 27V35M41 28V36M52 32V39" />
          <rect x="24" y="59" width="32" height="10" rx="5" fill="#ffcb63" />
        </g>
      </svg>
    </div>
  );
}
