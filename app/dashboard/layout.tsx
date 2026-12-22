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
      <div className="grid dashboard grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1.25fr]">
        <section className="panel pad stack">
          <h2>Active Missions</h2>
          {missions}
        </section>
        <section className="panel pad stack">
          <h2>Crew Status</h2>
          {crew}
        </section>
        <section className="panel pad stack md:col-span-2 lg:col-span-1">
          {statistics}
        </section>
      </div>
    </>
  );
}
