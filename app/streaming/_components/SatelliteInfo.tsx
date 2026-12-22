import { satellites } from "@/lib/data";
import { wait } from "@/lib/space";

export default async function SatelliteInfo() {
  await wait(4000);

  return (
    <div>
      {satellites.map((s) => (
        <div className="between line" key={s.name}>
          {s.name}
          <span className="badge">{s.status}</span>
        </div>
      ))}
    </div>
  );
}
