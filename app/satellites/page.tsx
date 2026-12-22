import { LuSatellite } from "react-icons/lu";
import { satellites } from "@/lib/data";

const satelliteStats = [
  { label: "Active satellites", value: 5 },
  { label: "Signal strength", value: "97%" },
  { label: "In orbit", value: 6 },
  { label: "Maintenance", value: 1 },
];

export default function Satellites() {
  return (
    <>
      <h1>Satellite Network</h1>
      <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4">
        {satelliteStats.map(({ label, value }) => (
          <div className="panel pad row stat" key={label}>
            <LuSatellite />
            <div>
              <p>{label}</p>
              <h2>{value}</h2>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr]">
        <section className="panel pad stack">
          <h2>Orbit Visualization</h2>
          <p>Simulated positions around Earth</p>
          <div className="planet" />
          <p>Earth · Low orbit · Global coverage</p>
        </section>
        <section className="panel pad stack">
          <h2>Satellites ({satellites.length})</h2>
          {satellites.map((s) => (
            <div className="between line satellite" key={s.name}>
              <div>
                <h3>{s.name}</h3>
                <p>{s.purpose}</p>
              </div>
              <p>{s.orbit} km</p>
              <div>
                {s.signal}%
                <progress aria-label="Signal" value={s.signal} max={100} />
              </div>
              <span className="badge">{s.status}</span>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
