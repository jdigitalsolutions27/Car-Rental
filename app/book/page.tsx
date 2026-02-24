import type { Metadata } from "next";

import { MultiStepBookingForm } from "@/components/booking/multi-step-booking-form";
import { Card, CardContent } from "@/components/ui/card";
import { getVehicles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Book Now",
  description: "Submit a complete booking request for your chosen RoadGo rental vehicle."
};

type BookPageProps = {
  searchParams?: {
    vehicle?: string;
  };
};

export default function BookPage({ searchParams }: BookPageProps) {
  const vehicles = getVehicles();

  return (
    <section className="container-width py-12">
      <p className="text-xs uppercase tracking-[0.2em] text-primary">24/7 Booking Desk</p>
      <h1 className="mt-3 text-4xl text-white md:text-5xl">Book Your Vehicle in Minutes</h1>
      <p className="mt-3 max-w-3xl text-zinc-300">
        Send complete details once, reduce back-and-forth chat, and secure your preferred schedule faster.
      </p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <MultiStepBookingForm vehicles={vehicles} initialVehicleSlug={searchParams?.vehicle} />
        <div className="space-y-4">
          <Card>
            <CardContent className="space-y-3 p-5 text-sm text-zinc-200">
              <p className="text-lg font-semibold text-white">Payment Methods</p>
              <p>
                `GCash`: Instant reservation payment and quick transfer confirmation.
              </p>
              <p>
                `Bank Transfer`: Best for corporate and higher-ticket rentals.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-2 p-5 text-sm text-zinc-200">
              <p className="text-lg font-semibold text-white">Before You Submit</p>
              <p>Prepare your valid ID and license details for faster approval.</p>
              <p>Double-check dates and pickup or delivery location.</p>
              <p className="text-amber-300">Limited units available today.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
