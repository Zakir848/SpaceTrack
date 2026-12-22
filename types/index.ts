import type { missions, astronauts } from "@/lib/data";

export type Mission = (typeof missions)[number];

export type Astronaut = (typeof astronauts)[number];
