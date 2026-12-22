import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  missions: ReactNode;
  crew: ReactNode;
  statistics: ReactNode;
};

export default function DashboardLayout({
  children,
  missions,
  crew,
  statistics,
}: Props) {
  return (
    <>
      {children}
      <div className="grid dashboard">
        <section className="panel pad stack">
          <h2>Active Missions</h2>
          {missions}
        </section>
        <section className="panel pad stack">
          <h2>Crew Status</h2>
          {crew}
        </section>
        <section className="panel pad stack">{statistics}</section>
      </div>
    </>
  );
}
