import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPHP(value: number) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0
  }).format(value);
}

export function dayDiff(start: string, end: string) {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const ms = endDate.getTime() - startDate.getTime();
  if (Number.isNaN(ms) || ms <= 0) return 0;
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

export function generateLeadMessage(vehicle = "(vehicle)", from = "(date)", to = "(date)") {
  const text = `Hi RoadGo Rentals! I want to book ${vehicle} from ${from} to ${to}. Is it available?`;
  return encodeURIComponent(text);
}
