import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { packages } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Packages",
  description: "Tourist, corporate, and airport pickup rental packages by RoadGo Rentals."
};

export default function PackagesPage() {
  return (
    <section className="container-width py-12">
      <p className="text-xs uppercase tracking-[0.2em] text-primary">Rental Packages</p>
      <h1 className="mt-3 text-4xl text-white md:text-5xl">Purpose-Built Packages for Every Booking Type</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {packages.map((item) => (
          <Card key={item.title}>
            <CardContent className="space-y-4 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">{item.audience}</p>
              <h2 className="text-2xl text-white">{item.title}</h2>
              <p className="text-sm text-zinc-300">{item.priceRange}</p>
              <div className="space-y-2 text-sm text-zinc-200">
                {item.inclusions.map((inclusion) => (
                  <p key={inclusion}>• {inclusion}</p>
                ))}
              </div>
              <Link href="/book" className="inline-block w-full">
                <Button className="w-full">Book This Package</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
