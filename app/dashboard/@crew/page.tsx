import { getAstronauts, wait } from "@/lib/space";
import { CrewList } from "@/components/Cards";
import TestError from "@/components/TestError";

export default async function Crew() {
  await wait(1600);
  const people = await getAstronauts();

  return (
    <>
      <CrewList
        people={people.filter((person) => person.status === "In Orbit")}
      />
      <TestError />
    </>
  );
}
