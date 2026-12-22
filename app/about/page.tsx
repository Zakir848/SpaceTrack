import Link from "next/link";
import { LuRocket, LuSatellite, LuUsers } from "react-icons/lu";

const features = [
  {
    href: "/missions",
    title: "Mission Tracking",
    Icon: LuRocket,
    text: "Follow launches and mission milestones.",
  },
  {
    href: "/astronauts",
    title: "Crew Management",
    Icon: LuUsers,
    text: "Explore astronaut profiles and roles.",
  },
  {
    href: "/satellites",
    title: "Satellite Monitoring",
    Icon: LuSatellite,
    text: "Check orbital altitude and signal strength.",
  },
];

export default async function About() {
  "use cache";

  return (
    <>
      <section className="hero about">
        <h1>
          About <em>SpaceTrack</em>
        </h1>
        <p>
          SpaceTrack is a student-built mission control center. Follow simulated
          flights, meet their crews and explore satellite data.
        </p>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-3">
        {features.map(({ href, title, Icon, text }) => (
          <Link href={href} className="panel pad stack stat" key={href}>
            <Icon />
            <h2>{title}</h2>
            <p>{text}</p>
          </Link>
        ))}
      </div>
      <section className="grid grid-cols-1 md:grid-cols-2 panel">
        <div className="photo launch" />
        <div className="pad stack">
          <h2>Our Mission</h2>
          <p>
            Make space exploration accessible while learning how Next.js streams
            independent sections, keeps dashboard views in sync and caches data
            between visits.
          </p>
          <Link className="btn" href="/missions">
            Explore Missions →
          </Link>
        </div>
      </section>
    </>
  );
}
