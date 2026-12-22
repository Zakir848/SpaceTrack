import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { missions, astronauts } from "./data";

export async function getMissions() {
  "use cache";
  cacheLife("hours");
  cacheTag("missions");

  return missions;
}

export async function getAstronauts() {
  "use cache";
  cacheLife("days");
  cacheTag("astronauts");

  return astronauts;
}

export async function wait(ms: number) {
  await connection();

  await new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getTelemetry() {
  await wait(6000);

  return [
    ["Temperature", (22 + Math.random()).toFixed(1) + " °C"],
    ["Velocity", (7.6 + Math.random() / 10).toFixed(2) + " km/s"],
    ["Signal strength", (98 + Math.random()).toFixed(1) + " %"],
    ["Battery", (87 + Math.random()).toFixed(1) + " %"],
  ];
}
