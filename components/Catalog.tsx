"use client";

import { useState } from "react";
import type { Mission } from "@/types";
import { MissionCard } from "./Cards";

export default function Catalog({ missions }: { missions: Mission[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [order, setOrder] = useState("");
  const [page, setPage] = useState(1);

  const results = missions.filter((mission) => {
    const matchesName = mission.name
      .toLowerCase()
      .includes(query.trim().toLowerCase());

    return matchesName && (!status || mission.status === status);
  });

  if (order === "oldest") results.sort((a, b) => a.date.localeCompare(b.date));
  if (order === "newest") results.sort((a, b) => b.date.localeCompare(a.date));

  const start = (page - 1) * 6;
  const visibleMissions = results.slice(start, start + 6);
  const pageNumbers = Array.from(
    { length: Math.ceil(results.length / 6) },
    (_, index) => index + 1,
  );

  return (
    <>
      <div className="between filters">
        <div>
          <h1>Space Missions</h1>
          <p>Explore missions across the solar system.</p>
        </div>
        <div className="row actions" onChange={() => setPage(1)}>
          <input
            type="search"
            aria-label="Search missions"
            placeholder="Search missions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            aria-label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All statuses</option>
            <option>Active</option>
            <option>Upcoming</option>
            <option>Completed</option>
          </select>
          <select
            aria-label="Launch date"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
          >
            <option value="">Launch date</option>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {visibleMissions.map((m) => (
          <MissionCard key={m.id} mission={m} />
        ))}
      </div>
      <div className="between">
        <p>{results.length} missions found</p>
        <div className="row">
          {pageNumbers.map((pageNumber) => (
            <button
              key={pageNumber}
              className={page === pageNumber ? "btn" : "btn secondary"}
              onClick={() => setPage(pageNumber)}
            >
              {pageNumber}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
