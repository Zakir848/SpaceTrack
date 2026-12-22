import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getMissions, getAstronauts, wait } from "@/lib/space";
import { Skeleton, Progress, CrewList, dateLabel } from "@/components/Cards";
import type { Mission } from "@/types";

const missionSteps = ["Launch", "Cruise", "Target operations", "Closeout"];

async function Crew({ mission }: { mission: Mission }) {
  await wait(900);
  const people = await getAstronauts();

  if (![1, 3, 7, 9].includes(mission.id)) return <p>Uncrewed spacecraft</p>;

  return (
    <CrewList
      people={people.filter((person) => person.status === "In Orbit")}
    />
  );
}

async function Updates({ mission }: { mission: Mission }) {
  await wait(1500);

  return (
    <div>
      <p className="line">
        {mission.ship} · {mission.status}
      </p>
      <p className="line">
        {mission.progress === 100
          ? "Final science report received."
          : mission.progress
            ? "Flight systems nominal. Tracking course to " +
              mission.target +
              "."
            : "Pre-launch checks scheduled."}
      </p>
    </div>
  );
}

async function Related({ mission }: { mission: Mission }) {
  await wait(2100);
  const missions = await getMissions();

  return missions
    .filter(
      (m) =>
        m.id !== mission.id &&
        (m.target === mission.target || m.status === mission.status),
    )
    .slice(0, 3)
    .map((m) => (
      <Link className="between line" href={"/missions/" + m.id} key={m.id}>
        {m.name}
        <small>{m.target} ↗</small>
      </Link>
    ));
}

export default async function Detail({ params }: PageProps<"/missions/[id]">) {
  const { id } = await params;
  const missions = await getMissions();
  const mission = missions.find((m) => String(m.id) === id);

  if (!mission) notFound();

  return (
    <>
      <Link className="link" href="/missions">
        ← All missions
      </Link>
      <section className="panel grid grid-cols-1 md:grid-cols-2">
        <div
          className="photo"
          style={{
            backgroundImage:
              "url(/" + (mission.id === 1 ? "orion" : mission.image) + ".webp)",
          }}
        />
        <div className="pad stack">
          <span className="badge">{mission.status}</span>
          <h1>{mission.name}</h1>
          <p>
            {mission.target} · Launch: {dateLabel(mission.date)}
          </p>
          <Progress value={mission.progress} />
        </div>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-3">
        <section className="panel pad stack">
          <h2>Spacecraft</h2>
          <h3>{mission.ship}</h3>
          <p>{mission.description}</p>
        </section>
        <section className="panel pad stack">
          <h2>Mission Timeline</h2>
          {missionSteps.map((step, i) => (
            <div key={step} className="between line">
              {step}
              <small>
                {mission.progress >= (i + 1) * 25
                  ? "Completed"
                  : mission.progress > i * 25
                    ? "In progress"
                    : "Pending"}
              </small>
            </div>
          ))}
        </section>
        <section className="panel pad stack">
          <h2>Crew</h2>
          <Suspense fallback={<Skeleton />}>
            <Crew mission={mission} />
          </Suspense>
        </section>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2">
        <section className="panel pad stack">
          <h2>Mission Updates</h2>
          <Suspense fallback={<Skeleton />}>
            <Updates mission={mission} />
          </Suspense>
        </section>
        <section className="panel pad stack">
          <h2>Related Missions</h2>
          <Suspense fallback={<Skeleton />}>
            <Related mission={mission} />
          </Suspense>
        </section>
      </div>
    </>
  );
}
