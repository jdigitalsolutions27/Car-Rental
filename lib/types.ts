export type VehicleType = "car" | "motorcycle";
export type Transmission = "Automatic" | "Manual";
export type Availability = "Available" | "Booked";

export interface Vehicle {
  slug: string;
  type: VehicleType;
  name: string;
  pricePerDay: number;
  pricePerWeek: number;
  pricePerMonth: number;
  transmission: Transmission;
  seats: number;
  fuel: string;
  features: string[];
  images: string[];
  availability: Availability;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export interface PackageItem {
  title: string;
  audience: string;
  priceRange: string;
  inclusions: string[];
}

export interface AdminBooking {
  id: string;
  customer: string;
  vehicle: string;
  from: string;
  to: string;
  status: "Pending" | "Confirmed" | "Completed";
}
