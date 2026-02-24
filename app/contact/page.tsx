import type { Metadata } from "next";
import { Clock3, PhoneCall } from "lucide-react";

import { ContactForm } from "@/components/sections/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import { brand } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact RoadGo Rentals for booking support, inquiries, and service details."
};

export default function ContactPage() {
  return (
    <section className="container-width py-12">
      <p className="text-xs uppercase tracking-[0.2em] text-primary">Contact</p>
      <h1 className="mt-3 text-4xl text-white md:text-5xl">Talk to RoadGo Rentals</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <ContactForm />
        <div className="space-y-4">
          <Card>
            <CardContent className="space-y-2 p-5 text-sm text-zinc-200">
              <p className="text-lg font-semibold text-white">Direct Contact</p>
              <a href={`tel:${brand.phone}`} className="flex items-center gap-2 text-zinc-100">
                <PhoneCall className="h-4 w-4 text-primary" />
                Click-to-call: {brand.phone}
              </a>
              <p>{brand.email}</p>
              <p>{brand.area}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-2 p-5 text-sm text-zinc-200">
              <p className="text-lg font-semibold text-white">Business Hours</p>
              <p className="flex items-center gap-2">
                <Clock3 className="h-4 w-4 text-primary" /> Mon-Sun: 7:00 AM - 10:00 PM
              </p>
              <p>Inquiries are monitored 24/7 for online bookings.</p>
            </CardContent>
          </Card>
          <div className="h-60 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-300">
            <p className="font-medium text-zinc-100">Google Map Placeholder</p>
            <p className="mt-2">
              Embed map here for office location and pickup pin. This layout is ready for Google Maps iframe.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
