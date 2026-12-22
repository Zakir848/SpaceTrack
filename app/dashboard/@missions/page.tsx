import { getMissions, wait } from "@/lib/space";
import { Progress } from "@/components/Cards";
import Image from "next/image";
import Link from "next/link";

export default async function Missions() {
  await wait(1000);
  const missions = await getMissions();

  return missions
    .filter((m) => m.status === "Active")
    .map((m) => (
      <Link key={m.id} href={"/missions/" + m.id} className="row line">
        <Image
          className="thumb"
          src={"/" + m.image + ".webp"}
          alt=""
          width={90}
          height={115}
        />
        <div className="grow stack">
          <h3>{m.name}</h3>
          <p>
            {m.target} · {m.status}
          </p>
          <Progress value={m.progress} />
        </div>
      </Link>
    ));
}
