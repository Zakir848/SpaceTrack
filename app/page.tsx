import { Suspense } from "react";
import Link from "next/link";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import { Skeleton, SectionTitle, dateLabel } from "@/components/Cards";
import { getMissions } from "@/lib/space";
import ActiveMissions from "./streaming/_components/ActiveMissions";
import Astronauts from "./streaming/_components/Astronauts";
import SatelliteInfo from "./streaming/_components/SatelliteInfo";
import Telemetry from "./streaming/_components/Telemetry";

export default async function Home() {
  const missions = await getMissions();
  const upcoming = missions
    .filter((m) => m.status === "Upcoming")
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <Hero />
      <Link href="/dashboard">
        <Stats />
      </Link>
      <div className="grid home grid-cols-1 xl:grid-cols-[3fr_1fr]">
        <section className="panel pad stack">
          <SectionTitle title="Active Missions" href="/missions" />
          <Suspense fallback={<Skeleton />}>
            <ActiveMissions />
          </Suspense>
        </section>
        <aside className="stack">
          <section className="panel pad stack">
            <SectionTitle title="Upcoming Launches" href="/missions" />
            {upcoming.slice(0, 3).map((m) => (
              <Link
                className="between line"
                key={m.id}
                href={"/missions/" + m.id}
              >
                {m.name}
                <small>{dateLabel(m.date)}</small>
              </Link>
            ))}
          </section>
          <section className="panel pad stack">
            <SectionTitle title="Astronauts" href="/astronauts" />
            <Suspense fallback={<Skeleton />}>
              <Astronauts />
            </Suspense>
          </section>
        </aside>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2">
        <section className="panel pad stack">
          <SectionTitle title="Satellite Info" href="/satellites" />
          <Suspense fallback={<Skeleton />}>
            <SatelliteInfo />
          </Suspense>
        </section>
        <section className="panel pad stack">
          <SectionTitle title="Telemetry" href="/dashboard/telemetry" />
          <Suspense fallback={<Skeleton />}>
            <Telemetry />
          </Suspense>
        </section>
      </div>
    </>
  );
}
