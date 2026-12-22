"use client";

import { LuOrbit } from "react-icons/lu";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { title: "Home", href: "/" },
  { title: "Missions", href: "/missions" },
  { title: "Astronauts", href: "/astronauts" },
  { title: "Satellites", href: "/satellites" },
  { title: "Dashboard", href: "/dashboard" },
  { title: "About", href: "/about" },
];

export default function Navbar() {
  const path = usePathname();
  return (
    <nav>
      <div className="wrap row">
        <Link href="/" className="logo">
          <LuOrbit />
          SpaceTrack
        </Link>
        <div className="links">
          {links.map((link) => {
            const active =
              path === link.href || path.startsWith(link.href + "/");

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
              >
                {link.title}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
