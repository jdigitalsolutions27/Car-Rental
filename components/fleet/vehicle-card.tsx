import Link from "next/link";
import { Gauge, Users, Fuel } from "lucide-react";

import { AvailabilityBadge } from "@/components/fleet/availability-badge";
import { ImageWithFallback } from "@/components/shared/image-with-fallback";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { fallbackVehicleImages } from "@/lib/constants";
import type { Vehicle } from "@/lib/types";
import { formatPHP } from "@/lib/utils";

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Card className="group overflow-hidden">
      <div className="relative h-52 overflow-hidden">
        <ImageWithFallback
          src={vehicle.images[0]}
          fallbackSrc={vehicle.type === "motorcycle" ? fallbackVehicleImages.motorcycle : fallbackVehicleImages.car}
          alt={vehicle.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-lg font-semibold text-white">{vehicle.name}</p>
            <p className="mt-1 text-sm text-zinc-300">
              {formatPHP(vehicle.pricePerDay)} <span className="text-zinc-500">/ day</span>
            </p>
          </div>
          <AvailabilityBadge availability={vehicle.availability} />
        </div>
        <div className="grid grid-cols-3 gap-2 text-xs text-zinc-300">
          <div className="rounded-lg border border-white/10 p-2">
            <Gauge className="mb-1 h-4 w-4 text-primary" />
            {vehicle.transmission}
          </div>
          <div className="rounded-lg border border-white/10 p-2">
            <Users className="mb-1 h-4 w-4 text-primary" />
            {vehicle.seats} seats
          </div>
          <div className="rounded-lg border border-white/10 p-2">
            <Fuel className="mb-1 h-4 w-4 text-primary" />
            {vehicle.fuel}
          </div>
        </div>
        <Link href={`/fleet/${vehicle.slug}`}>
          <Button variant="outline" className="w-full">
            View Details
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
