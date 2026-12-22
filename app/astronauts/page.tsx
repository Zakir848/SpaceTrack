import { getAstronauts } from "@/lib/space";
import Crew from "@/components/Crew";

export default async function Astronauts() {
  return <Crew people={await getAstronauts()} />;
}
