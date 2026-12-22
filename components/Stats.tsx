import { LuRocket, LuUsers, LuSatellite, LuCalendarDays } from "react-icons/lu";
import { missions, astronauts, satellites } from "@/lib/data";

export default function Stats() {
  const stats = [
    {
      label: "Active Missions",
      value: missions.filter((m) => m.status === "Active").length,
      Icon: LuRocket,
    },
    { label: "Astronauts", value: astronauts.length, Icon: LuUsers },
    { label: "Satellites", value: satellites.length, Icon: LuSatellite },
    {
      label: "Upcoming Launches",
      value: missions.filter((m) => m.status === "Upcoming").length,
      Icon: LuCalendarDays,
    },
  ];

  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4">
      {stats.map(({ label, value, Icon }) => (
        <div className="row panel pad stat" key={label}>
          <Icon />
          <div>
            <p>{label}</p>
            <h2>{value}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}
