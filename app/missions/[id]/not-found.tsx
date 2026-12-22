import Link from "next/link";

export default function MissingMission() {
  return (
    <div className="stack">
      <h1>Mission not found</h1>
      <Link className="link" href="/missions">
        Back to missions
      </Link>
    </div>
  );
}
