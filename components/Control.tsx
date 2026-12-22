import Link from "next/link";

export default function Control({
  telemetry = false,
}: {
  telemetry?: boolean;
}) {
  return (
    <header className="hero station">
      <span className="eyebrow">SpaceTrack</span>
      <h1>Mission Control</h1>
      <div className="row actions">
        <Link className={telemetry ? "btn secondary" : "btn"} href="/dashboard">
          Overview
        </Link>
        <Link
          className={telemetry ? "btn" : "btn secondary"}
          href="/dashboard/telemetry"
        >
          Telemetry
        </Link>
      </div>
    </header>
  );
}
