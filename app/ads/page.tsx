import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Ads Landing",
  description: "High-converting booking landing page for ad traffic."
};

export default function AdsPage() {
  return (
    <div className="pb-16">
      <section className="relative overflow-hidden border-b border-white/10 py-16">
        <div className="container-width grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary">Premium Rentals in Tacloban</p>
            <h1 className="mt-3 text-4xl text-white md:text-6xl">Need a Car or Motorcycle Today?</h1>
            <p className="mt-4 text-zinc-300">Fast approval, transparent pricing, and clean units you can trust.</p>
            <Link href="/fleet" className="mt-8 inline-block">
              <Button size="lg">Check Available Units</Button>
            </Link>
          </div>
          <div className="relative h-[320px] overflow-hidden rounded-3xl border border-white/15">
            <Image
              src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=80"
              alt="RoadGo rentals promo"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="container-width py-8">
        <div className="rounded-2xl border border-primary/30 bg-primary/15 p-4 text-center text-white">
          Weekend Promo - Save 10% on select units
        </div>
      </section>

      <section className="container-width py-10">
        <h2 className="text-3xl text-white">What Customers Say</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {testimonials.slice(0, 3).map((item) => (
            <Card key={item.name}>
              <CardContent className="space-y-3 p-5">
                <p className="text-sm text-zinc-200">&ldquo;{item.quote}&rdquo;</p>
                <p className="text-sm font-semibold text-white">{item.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-width pt-8 text-center">
        <Link href="/fleet">
          <Button size="lg">Check Available Units</Button>
        </Link>
      </section>
    </div>
  );
}
