import { updateTag } from "next/cache";
import { getMissions, wait } from "@/lib/space";
import { Progress } from "@/components/Cards";

const missionStats = ["Total", "Active", "Completed", "Upcoming"];

async function refresh() {
  "use server";

  updateTag("missions");
}

export default async function Statistics() {
  await wait(700);
  const missions = await getMissions();
  const average =
    missions.reduce((sum, m) => sum + m.progress, 0) / missions.length;

  return (
    <>
      <h2>Mission Statistics</h2>
      <div className="grid grid-cols-1 xs:grid-cols-2">
        {missionStats.map((label) => (
          <div className="panel pad" key={label}>
            <p>{label}</p>
            <h2>
              {
                missions.filter((m) => label === "Total" || m.status === label)
                  .length
              }
            </h2>
          </div>
        ))}
      </div>
      <h3>Fleet average</h3>
      <Progress value={Math.round(average)} />
      <form action={refresh}>
        <button className="btn outline">Refresh mission cache</button>
      </form>
    </>
  );
}
