import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AvailabilityCalendar } from "@/components/fleet/availability-calendar";
import { AvailabilityBadge } from "@/components/fleet/availability-badge";
import { VehicleCard } from "@/components/fleet/vehicle-card";
import { VehicleGallery } from "@/components/fleet/vehicle-gallery";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getRelatedVehicles, getVehicleBySlug, getVehicles } from "@/lib/data";
import { formatPHP, generateLeadMessage } from "@/lib/utils";

type VehicleDetailsProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return getVehicles().map((vehicle) => ({ slug: vehicle.slug }));
}

export async function generateMetadata({ params }: VehicleDetailsProps): Promise<Metadata> {
  const vehicle = getVehicleBySlug(params.slug);

  if (!vehicle) {
    return { title: "Vehicle Not Found" };
  }

  return {
    title: vehicle.name,
    description: `Rent the ${vehicle.name} from RoadGo Rentals with transparent daily, weekly, and monthly pricing.`
  };
}

export default function VehicleDetailsPage({ params }: VehicleDetailsProps) {
  const vehicle = getVehicleBySlug(params.slug);

  if (!vehicle) notFound();

  const related = getRelatedVehicles(vehicle, 3);
  const dailyForWeek = vehicle.pricePerDay * 7;
  const dailyForMonth = vehicle.pricePerDay * 30;
  const weeklySavings = dailyForWeek - vehicle.pricePerWeek;
  const monthlySavings = dailyForMonth - vehicle.pricePerMonth;
  const encoded = generateLeadMessage(vehicle.name, "(date)", "(date)");

  return (
    <section className="container-width py-12">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <VehicleGallery images={vehicle.images} name={vehicle.name} type={vehicle.type} />
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <AvailabilityBadge availability={vehicle.availability} />
            <p className="text-sm text-zinc-300">{vehicle.type === "car" ? "Car" : "Motorcycle"}</p>
          </div>
          <h1 className="text-4xl text-white">{vehicle.name}</h1>
          <div className="grid gap-3">
            <Card>
              <CardContent className="p-4">
                <p className="text-xs uppercase tracking-widest text-zinc-400">Daily</p>
                <p className="text-2xl font-semibold text-white">{formatPHP(vehicle.pricePerDay)}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-xs uppercase tracking-widest text-zinc-400">Weekly</p>
                <p className="text-2xl font-semibold text-white">{formatPHP(vehicle.pricePerWeek)}</p>
                <p className="mt-1 text-xs text-emerald-300">Save {formatPHP(weeklySavings)}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-xs uppercase tracking-widest text-zinc-400">Monthly</p>
                <p className="text-2xl font-semibold text-white">{formatPHP(vehicle.pricePerMonth)}</p>
                <p className="mt-1 text-xs text-emerald-300">Save {formatPHP(monthlySavings)}</p>
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Link href={`/book?vehicle=${vehicle.slug}`}>
              <Button className="w-full">Reserve Now</Button>
            </Link>
            <a href={`https://m.me/?text=${encoded}`} target="_blank" rel="noreferrer">
              <Button variant="outline" className="w-full">
                Message on Messenger
              </Button>
            </a>
            <a href={`https://wa.me/639000000000?text=${encoded}`} target="_blank" rel="noreferrer" className="sm:col-span-2">
              <Button variant="secondary" className="w-full">
                Message on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardContent className="p-5">
            <p className="text-lg font-semibold text-white">Specs</p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-zinc-300">
              <div className="rounded-lg border border-white/10 p-3">Transmission: {vehicle.transmission}</div>
              <div className="rounded-lg border border-white/10 p-3">Seats: {vehicle.seats}</div>
              <div className="rounded-lg border border-white/10 p-3">Fuel: {vehicle.fuel}</div>
              <div className="rounded-lg border border-white/10 p-3">Type: {vehicle.type}</div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {vehicle.features.map((feature) => (
                <span key={feature} className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-200">
                  {feature}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
        <AvailabilityCalendar seed={vehicle.slug.length} />
      </div>

      <div className="mt-12">
        <h2 className="text-2xl text-white">Related Vehicles</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {related.map((item) => (
            <VehicleCard key={item.slug} vehicle={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
