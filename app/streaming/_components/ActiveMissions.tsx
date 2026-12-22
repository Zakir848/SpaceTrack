import { wait, getMissions } from "@/lib/space";
import { MissionCard } from "@/components/Cards";

export default async function ActiveMissions() {
  await wait(2000);
  const missions = await getMissions();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3">
      {missions
        .filter((m) => m.status === "Active")
        .map((m) => (
          <MissionCard key={m.id} mission={m} />
        ))}
    </div>
  );
}
