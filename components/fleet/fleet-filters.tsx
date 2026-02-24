"use client";

import { useMemo, useState } from "react";

import { VehicleCard } from "@/components/fleet/vehicle-card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { Vehicle } from "@/lib/types";
import { Button } from "@/components/ui/button";

export function FleetFilters({
  vehicles,
  initialType = "all"
}: {
  vehicles: Vehicle[];
  initialType?: "all" | "car" | "motorcycle";
}) {
  const [type, setType] = useState<"all" | "car" | "motorcycle">(initialType);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [transmission, setTransmission] = useState<"all" | "Automatic" | "Manual">("all");
  const [seats, setSeats] = useState<"all" | "2" | "4" | "5" | "7">("all");
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc">("newest");

  const filteredVehicles = useMemo(() => {
    const min = Number(minPrice) || 0;
    const max = Number(maxPrice) || Number.MAX_SAFE_INTEGER;

    const result = vehicles.filter((vehicle) => {
      const passType = type === "all" ? true : vehicle.type === type;
      const passTransmission = transmission === "all" ? true : vehicle.transmission === transmission;
      const passSeats = seats === "all" ? true : vehicle.seats >= Number(seats);
      const passPrice = vehicle.pricePerDay >= min && vehicle.pricePerDay <= max;

      return passType && passTransmission && passSeats && passPrice;
    });

    if (sortBy === "price-asc") {
      result.sort((a, b) => a.pricePerDay - b.pricePerDay);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.pricePerDay - a.pricePerDay);
    }

    return result;
  }, [maxPrice, minPrice, seats, sortBy, transmission, type, vehicles]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant={type === "all" ? "default" : "outline"} size="sm" onClick={() => setType("all")}>
          All ({vehicles.length})
        </Button>
        <Button variant={type === "car" ? "default" : "outline"} size="sm" onClick={() => setType("car")}>
          Cars ({vehicles.filter((vehicle) => vehicle.type === "car").length})
        </Button>
        <Button
          variant={type === "motorcycle" ? "default" : "outline"}
          size="sm"
          onClick={() => setType("motorcycle")}
        >
          Motorcycles ({vehicles.filter((vehicle) => vehicle.type === "motorcycle").length})
        </Button>
      </div>
      <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 md:grid-cols-3 lg:grid-cols-6">
        <Select value={type} onChange={(event) => setType(event.target.value as typeof type)}>
          <option value="all">Cars / Motorcycles</option>
          <option value="car">Cars</option>
          <option value="motorcycle">Motorcycles</option>
        </Select>
        <Input
          type="number"
          min={0}
          placeholder="Min Price"
          value={minPrice}
          onChange={(event) => setMinPrice(event.target.value)}
        />
        <Input
          type="number"
          min={0}
          placeholder="Max Price"
          value={maxPrice}
          onChange={(event) => setMaxPrice(event.target.value)}
        />
        <Select value={transmission} onChange={(event) => setTransmission(event.target.value as typeof transmission)}>
          <option value="all">Transmission</option>
          <option value="Automatic">Automatic</option>
          <option value="Manual">Manual</option>
        </Select>
        <Select value={seats} onChange={(event) => setSeats(event.target.value as typeof seats)}>
          <option value="all">Seats</option>
          <option value="2">2+</option>
          <option value="4">4+</option>
          <option value="5">5+</option>
          <option value="7">7+</option>
        </Select>
        <Select value={sortBy} onChange={(event) => setSortBy(event.target.value as typeof sortBy)}>
          <option value="newest">Sort: Newest</option>
          <option value="price-asc">Sort: Price Low to High</option>
          <option value="price-desc">Sort: Price High to Low</option>
        </Select>
      </div>
      <p className="text-sm text-zinc-300">{filteredVehicles.length} units match your filters</p>
      {filteredVehicles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-8 text-center text-zinc-300">
          No vehicles found for these filters.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.slug} vehicle={vehicle} />
          ))}
        </div>
      )}
    </div>
  );
}
