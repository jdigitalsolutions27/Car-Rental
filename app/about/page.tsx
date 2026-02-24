import type { Metadata } from "next";

import { StatsCounters } from "@/components/sections/stats-counters";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About",
  description: "Learn RoadGo Rentals story, safety promise, and business rental capabilities."
};

export default function AboutPage() {
  return (
    <section className="container-width py-12">
      <p className="text-xs uppercase tracking-[0.2em] text-primary">About RoadGo Rentals</p>
      <h1 className="mt-3 text-4xl text-white md:text-5xl">Built for Reliability, Designed for Fast Booking</h1>
      <p className="mt-4 max-w-3xl text-zinc-300">
        RoadGo Rentals started as a local mobility provider helping families, professionals, and travelers move around
        Tacloban with confidence. We focus on clean units, consistent maintenance, and transparent rental terms.
      </p>

      <div className="mt-10">
        <StatsCounters />
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <Card>
          <CardContent className="space-y-3 p-5 text-sm text-zinc-200">
            <h2 className="text-2xl text-white">Safety & Maintenance Promise</h2>
            <p>Every vehicle undergoes routine inspection before release and after return.</p>
            <p>We monitor brakes, tire condition, lights, fluids, and essential electronics.</p>
            <p>Units with unresolved issues are not released for booking.</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-3 p-5 text-sm text-zinc-200">
            <h2 className="text-2xl text-white">Business & Corporate Rentals</h2>
            <p>Need multiple units for teams, site visits, or events? We support recurring and monthly rentals.</p>
            <p>Corporate billing options and account-level support are available for approved partners.</p>
            <p>Fleet combinations can include both cars and motorcycles depending on project needs.</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
