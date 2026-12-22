import Telemetry from "@/app/streaming/_components/Telemetry";
import { Suspense } from "react";
import { Skeleton } from "@/components/Cards";

export default function LiveStatistics() {
  return (
    <>
      <div className="between">
        <h2>Live Telemetry</h2>
        <span className="badge">Simulated</span>
      </div>
      <Suspense fallback={<Skeleton />}>
        <Telemetry />
      </Suspense>
    </>
  );
}
