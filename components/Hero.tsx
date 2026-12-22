import Link from "next/link";
import { LuRocket, LuMonitor } from "react-icons/lu";

export default function Hero() {
  return (
    <section className="hero moon">
      <Link className="eyebrow" href="/missions/1">
        Featured mission · Artemis III ↗
      </Link>
      <h1>Explore the future of space</h1>
      <p>
        Track missions, crews, satellites, and upcoming launches in real time
        from our student-built mission control.
      </p>
      <div className="row actions">
        <Link className="btn" href="/missions">
          <LuRocket />
          Explore Missions
        </Link>
        <Link className="btn secondary" href="/dashboard">
          <LuMonitor />
          Mission Control
        </Link>
      </div>
    </section>
  );
}
