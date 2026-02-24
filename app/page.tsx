import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Star } from "lucide-react";

import { FleetPreviewTabs } from "@/components/sections/fleet-preview-tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { faqs, howItWorks, testimonials, trustPoints } from "@/lib/constants";
import { getFeaturedVehiclesByType } from "@/lib/data";

export const metadata: Metadata = {
  title: "Premium Car & Motorcycle Rentals — Book Anytime",
  description: "RoadGo Rentals offers premium car and motorcycle rentals in Tacloban with transparent pricing and 24/7 booking."
};

export default function HomePage() {
  const cars = getFeaturedVehiclesByType("car", 6);
  const motorcycles = getFeaturedVehiclesByType("motorcycle", 6);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-white/10 py-16 md:py-24">
        <div className="container-width grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-primary">Tacloban Premium Mobility</p>
            <h1 className="mt-4 text-4xl leading-tight text-white md:text-6xl">
              Premium Car & Motorcycle Rentals
              <span className="text-primary"> Book Anytime</span>
            </h1>
            <p className="mt-5 text-lg text-zinc-300">Clean units • Transparent pricing • 24/7 booking</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/fleet">
                <Button size="lg">View Fleet</Button>
              </Link>
              <Link href="/book">
                <Button size="lg" variant="outline">
                  Book Now
                </Button>
              </Link>
              <Link href="/fleet?type=motorcycle">
                <Button size="lg" variant="secondary">
                  Motorcycle Rentals
                </Button>
              </Link>
            </div>
            <p className="mt-5 text-sm text-amber-300">Limited units available today</p>
          </div>
          <div className="relative h-[320px] overflow-hidden rounded-3xl border border-white/15 md:h-[430px]">
            <Image
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80"
              alt="Premium rental vehicles"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          </div>
        </div>
      </section>

      <section className="container-width py-10">
        <div className="grid gap-3 md:grid-cols-4">
          {trustPoints.map((item) => (
            <Card key={item} className="border-white/10">
              <CardContent className="flex items-center gap-3 p-4 text-sm text-zinc-200">
                <ShieldCheck className="h-4 w-4 text-primary" />
                {item}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-width py-14">
        <h2 className="section-title">Fleet Preview</h2>
        <p className="section-subtitle">Compare our most requested cars and motorcycles before you submit your booking.</p>
        <div className="mt-8">
          <FleetPreviewTabs cars={cars} motorcycles={motorcycles} />
        </div>
      </section>

      <section className="container-width py-14">
        <h2 className="section-title">How It Works</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {howItWorks.map((step, index) => (
            <Card key={step}>
              <CardContent className="p-5">
                <p className="text-xs uppercase tracking-widest text-zinc-400">Step {index + 1}</p>
                <p className="mt-2 text-lg font-medium text-white">{step}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-width py-6">
        <div className="rounded-2xl border border-primary/30 bg-primary/15 p-5 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-primary">Promo</p>
          <p className="mt-1 text-2xl text-white">Weekend Promo - Save 10%</p>
        </div>
      </section>

      <section className="container-width py-14">
        <h2 className="section-title">Client Testimonials</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.name}>
              <CardContent className="p-5">
                <div className="mb-3 flex gap-1 text-primary">
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                </div>
                <p className="text-sm leading-relaxed text-zinc-200">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <p className="mt-4 text-sm font-semibold text-white">{item.name}</p>
                <p className="text-xs text-zinc-400">{item.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-width py-14">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {faqs.map((item) => (
            <Card key={item.q}>
              <CardContent className="space-y-2 p-5">
                <p className="font-medium text-white">{item.q}</p>
                <p className="text-sm text-zinc-300">{item.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-width py-14">
        <h2 className="section-title">Why a Website Beats Facebook-Only</h2>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-white/5">
              <tr>
                <th className="p-4 text-zinc-200">Facebook Only</th>
                <th className="p-4 text-zinc-200">Website System</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-white/10">
                <td className="p-4 text-zinc-300">Missed chats and delayed replies</td>
                <td className="p-4 text-zinc-100">24/7 booking collection with forms</td>
              </tr>
              <tr className="border-t border-white/10">
                <td className="p-4 text-zinc-300">Repeated questions in Messenger</td>
                <td className="p-4 text-zinc-100">Structured pricing, policies, and FAQ</td>
              </tr>
              <tr className="border-t border-white/10">
                <td className="p-4 text-zinc-300">No clear fleet visibility</td>
                <td className="p-4 text-zinc-100">Live-looking fleet cards and filters</td>
              </tr>
              <tr className="border-t border-white/10">
                <td className="p-4 text-zinc-300">Manual message sorting</td>
                <td className="p-4 text-zinc-100">Consistent lead summaries per inquiry</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="container-width pb-16 pt-8">
        <Card className="border-primary/30 bg-primary/10">
          <CardContent className="flex flex-col items-start justify-between gap-5 p-6 md:flex-row md:items-center">
            <div>
              <p className="text-xs uppercase tracking-widest text-primary">Final CTA</p>
              <h3 className="mt-2 text-3xl text-white">Check Availability Now</h3>
            </div>
            <Link href="/book">
              <Button size="lg" className="gap-2">
                Start Booking <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
