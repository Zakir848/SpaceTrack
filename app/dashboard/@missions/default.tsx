import Link from "next/link";

export default function Fallback() {
  return (
    <>
      <p>The missions panel is unavailable on direct entry to this view.</p>
      <Link className="link" href="/dashboard">
        Open overview →
      </Link>
    </>
  );
}
