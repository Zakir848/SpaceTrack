import { wait, getMissions } from "@/lib/space";
import { MissionCard } from "@/components/Cards";

export default async function ActiveMissions() {
  await wait(2000);
  const missions = await getMissions();

  return (
    <div className="grid three">
      {missions
        .filter((m) => m.status === "Active")
        .map((m) => (
          <MissionCard key={m.id} mission={m} />
        ))}
    </div>
  );
}
