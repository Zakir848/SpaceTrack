import { getAstronauts, wait } from "@/lib/space";
import Image from "next/image";

export default async function Astronauts() {
  await wait(3000);
  const people = await getAstronauts();

  return (
    <div className="grid grid-cols-3 faces">
      {people.slice(0, 3).map((person) => (
        <div key={person.name}>
          <Image
            src={"/" + person.image + ".webp"}
            alt=""
            width={110}
            height={115}
          />
          <small>{person.name}</small>
        </div>
      ))}
    </div>
  );
}
