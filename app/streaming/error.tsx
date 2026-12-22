"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="panel pad stack">
      <h2>Unable to load this section</h2>
      <button className="btn" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
