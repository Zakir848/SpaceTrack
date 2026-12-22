import { getMissions } from "@/lib/space";
import Catalog from "@/components/Catalog";

export default async function Missions() {
  const missions = await getMissions();

  return <Catalog missions={missions} />;
}
