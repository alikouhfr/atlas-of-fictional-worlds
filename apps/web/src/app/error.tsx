"use client";

import type { ErrorPageProps } from "./_types/error";

const ErrorPage = ({ error, reset }: ErrorPageProps) => (
  <main id="main" className="atlas-page flex min-h-screen max-w-[760px] flex-col justify-center py-20">
    <p className="atlas-eyebrow">Something broke</p>
    <h1 className="mt-4 font-ui text-[clamp(30px,4vw,48px)] font-medium leading-[1.02] tracking-[-0.025em] text-ink">
      The atlas could not open this page.
    </h1>
    <p className="mt-5 max-w-[48ch] font-ui text-[14px] leading-relaxed text-muted">
      This is an error in the reading room, not in the books. Try again, or return to the front page.
    </p>
    {error.digest ? <p className="mt-3 font-mono text-[10.5px] text-muted">Reference: {error.digest}</p> : null}
    <div className="mt-8 flex flex-wrap gap-3">
      <button
        type="button"
        onClick={reset}
        className="h-10 border border-rule-strong px-4 font-ui text-[12px] uppercase tracking-[0.12em] text-ink transition-colors hover:bg-surface-alt"
      >
        Try again
      </button>
      <a
        href="/"
        className="inline-flex h-10 items-center border border-transparent px-4 font-ui text-[12px] uppercase tracking-[0.12em] text-ink underline decoration-rule-strong underline-offset-4"
      >
        Front page
      </a>
    </div>
  </main>
);

export default ErrorPage;
