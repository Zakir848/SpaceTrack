import "./globals.css";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "SpaceTrack | Mission Control",
  description: "Explore missions, crews and satellites.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={<nav />}>
          <Navbar />
        </Suspense>
        <main className="wrap stack">{children}</main>
        <footer className="wrap">
          SpaceTrack · Student Mission Control · Simulated data
        </footer>
      </body>
    </html>
  );
}
