import type { Metadata } from "next";

import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Policies",
  description: "RoadGo Rentals requirements, deposit, fuel, late return, and cancellation policies."
};

const policyItems = [
  {
    title: "Requirements",
    body: "Valid government ID, driver’s license, and completed booking form are required prior to release."
  },
  {
    title: "Deposit Rules",
    body: "A refundable security deposit applies depending on vehicle class and rental duration."
  },
  {
    title: "Fuel Policy",
    body: "Vehicles must be returned at the same fuel level released. Fuel discrepancy charges apply."
  },
  {
    title: "Late Return Policy",
    body: "Late returns incur hourly fees. Extended delays may be billed at an additional day rate."
  },
  {
    title: "Cancellation Policy",
    body: "Cancellations within 24 hours may incur reservation fees. Early cancellation has no penalty."
  }
];

export default function PoliciesPage() {
  return (
    <section className="container-width py-12">
      <p className="text-xs uppercase tracking-[0.2em] text-primary">Rental Policies</p>
      <h1 className="mt-3 text-4xl text-white md:text-5xl">Clear Terms for Faster Decisions</h1>
      <div className="mt-8 space-y-4">
        {policyItems.map((item) => (
          <Card key={item.title}>
            <CardContent className="space-y-2 p-5 text-sm text-zinc-200">
              <h2 className="text-2xl text-white">{item.title}</h2>
              <p>{item.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
