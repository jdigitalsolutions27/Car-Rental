import rawVehicles from "@/data/vehicles.json";
import type { Vehicle, VehicleType } from "@/lib/types";

const vehicles = rawVehicles as Vehicle[];

export function getVehicles() {
  return vehicles;
}

export function getFeaturedVehiclesByType(type: VehicleType, limit = 6) {
  return vehicles.filter((vehicle) => vehicle.type === type).slice(0, limit);
}

export function getVehicleBySlug(slug: string) {
  return vehicles.find((vehicle) => vehicle.slug === slug);
}

export function getRelatedVehicles(vehicle: Vehicle, limit = 3) {
  return vehicles
    .filter((item) => item.type === vehicle.type && item.slug !== vehicle.slug)
    .slice(0, limit);
}

export function getVehiclesByType(type: VehicleType) {
  return vehicles.filter((vehicle) => vehicle.type === type);
}
