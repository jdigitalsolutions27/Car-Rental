import { Badge } from "@/components/ui/badge";

export function AvailabilityBadge({ availability }: { availability: "Available" | "Booked" }) {
  if (availability === "Available") {
    return <Badge variant="success">Available</Badge>;
  }

  return <Badge variant="danger">Booked</Badge>;
}
