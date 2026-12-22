import Link from "next/link";
import Image from "next/image";
import { LuCalendarDays, LuOrbit, LuArrowRight } from "react-icons/lu";
import type { Mission, Astronaut } from "@/types";

export function dateLabel(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function SectionTitle({ title, href }: { title: string; href: string }) {
  return (
    <div className="between">
      <h2>{title}</h2>
      <Link className="link" href={href}>
        View all <LuArrowRight />
      </Link>
    </div>
  );
}

export function Progress({ value }: { value: number }) {
  return (
    <div>
      <div className="between small">
        Mission progress <strong>{value}%</strong>
      </div>
      <progress aria-label="Mission progress" value={value} max={100} />
    </div>
  );
}

export function MissionCard({ mission }: { mission: Mission }) {
  return (
    <article className="panel card">
      <Image
        className="cover"
        src={"/" + mission.image + ".webp"}
        alt={mission.name}
        width={500}
        height={220}
      />
      <div className="pad stack">
        <div className="between">
          <h2>{mission.name}</h2>
          <span className="badge">{mission.status}</span>
        </div>
        <p>
          <LuOrbit />
          Destination: {mission.target}
        </p>
        <p>
          <LuCalendarDays />
          Launch: {dateLabel(mission.date)}
        </p>
        <Progress value={mission.progress} />
        <Link className="btn outline" href={"/missions/" + mission.id}>
          View Details
        </Link>
      </div>
    </article>
  );
}

export function CrewList({ people }: { people: Astronaut[] }) {
  return (
    <div className="stack">
      {people.map((person) => (
        <div className="row" key={person.name}>
          <Image
            className="portrait"
            src={"/" + person.image + ".webp"}
            alt=""
            width={60}
            height={68}
          />
          <div>
            <h3>{person.name}</h3>
            <p>{person.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Skeleton() {
  return (
    <div className="panel pad stack pulse" role="status" aria-label="Loading">
      <div />
      <div />
      <div />
    </div>
  );
}
