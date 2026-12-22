"use client";

import { use } from "react";
import type { getTelemetry } from "@/lib/space";

const chartPoints = [
  "0,23 10,18 22,20 32,6 44,27 57,19 63,26 75,14 87,20 99,10 110,16 120,9",
  "0,34 13,30 25,31 39,21 48,25 65,18 79,19 91,12 102,14 120,5",
  "0,15 15,11 28,20 40,8 57,15 69,12 80,22 93,13 106,18 120,12",
  "0,6 15,10 26,9 43,17 57,14 70,23 85,20 97,26 111,24 120,29",
];

export default function Readings({
  data,
}: {
  data: ReturnType<typeof getTelemetry>;
}) {
  const readings = use(data);

  return (
    <div className="stack">
      {readings.map(([label, value], index) => (
        <div className="between panel pad" key={label}>
          <div>
            <p>{label}</p>
            <h2>{value}</h2>
          </div>
          <svg className="chart" viewBox="0 0 120 40" aria-hidden="true">
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              points={chartPoints[index]}
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
