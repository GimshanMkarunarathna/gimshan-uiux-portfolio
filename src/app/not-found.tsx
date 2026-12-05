import Link from "next/link";

export default function NotFound() {
  return (
    <main className="nf">
      <span className="eyebrow">ERROR 404</span>
      <h1>
        This page drifted <span>off the grid.</span>
      </h1>
      <p>
        The link may be outdated, or the page may have moved. The work is still
        where you left it.
      </p>
      <div className="nf-actions">
        <Link className="btn primary" href="/">
          Back to home
        </Link>
        <Link className="btn ghost" href="/#projects">
          View selected work
        </Link>
      </div>
    </main>
  );
}
