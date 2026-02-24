import type { Metadata } from "next";

import { FleetFilters } from "@/components/fleet/fleet-filters";
import { getVehicles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Fleet Listing",
  description: "Browse RoadGo Rentals fleet with filters for type, price, transmission, and seating."
};

type FleetPageProps = {
  searchParams?: {
    type?: string;
  };
};

export default function FleetPage({ searchParams }: FleetPageProps) {
  const vehicles = getVehicles();
  const initialType = searchParams?.type === "car" || searchParams?.type === "motorcycle" ? searchParams.type : "all";

  return (
    <section className="container-width py-12">
      <p className="text-xs uppercase tracking-[0.2em] text-primary">RoadGo Fleet</p>
      <h1 className="mt-3 text-4xl text-white md:text-5xl">Cars & Motorcycles Available for Rent</h1>
      <p className="mt-3 max-w-3xl text-zinc-300">
        Filter by budget and requirements to find your ideal unit. Limited units available today.
      </p>
      <div className="mt-8">
        <FleetFilters vehicles={vehicles} initialType={initialType} />
      </div>
    </section>
  );
}
