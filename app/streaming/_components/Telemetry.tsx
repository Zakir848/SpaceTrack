import { getTelemetry } from "@/lib/space";
import Readings from "@/components/Readings";

export default async function Telemetry() {
  return <Readings data={getTelemetry()} />;
}
