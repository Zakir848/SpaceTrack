"use client";

import { useState } from "react";
import Image from "next/image";
import type { Astronaut } from "@/types";

const crewStats = ["Total Crew", "In Orbit", "Available"];

export default function Crew({ people }: { people: Astronaut[] }) {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const filtered = people.filter(
    (person) =>
      person.name.toLowerCase().includes(query.toLowerCase()) &&
      (!role || person.role === role),
  );

  return (
    <>
      <div className="between filters">
        <div>
          <h1>Meet the Crew</h1>
          <p>The astronauts behind today’s space missions.</p>
        </div>
        <div className="row actions">
          {crewStats.map((label) => (
            <div key={label} className="panel pad">
              <p>{label}</p>
              <h2>
                {
                  people.filter(
                    (p) => label === "Total Crew" || p.status === label,
                  ).length
                }
              </h2>
            </div>
          ))}
        </div>
      </div>
      <div className="row actions">
        <input
          type="search"
          placeholder="Search astronauts..."
          aria-label="Search astronauts"
          onChange={(e) => setQuery(e.target.value)}
        />
        <select aria-label="Role" onChange={(e) => setRole(e.target.value)}>
          <option value="">All roles</option>
          {people.map((p) => (
            <option key={p.role}>{p.role}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((person) => (
          <article className="panel row crew" key={person.name}>
            <Image
              src={"/" + person.image + ".webp"}
              alt=""
              width={190}
              height={245}
            />
            <div className="stack">
              <h2>{person.name}</h2>
              <p>{person.country}</p>
              <p>{person.role}</p>
              <span className="badge">{person.status}</span>
            </div>
          </article>
        ))}
      </div>
      {!filtered.length && <p>No astronauts found.</p>}
    </>
  );
}
