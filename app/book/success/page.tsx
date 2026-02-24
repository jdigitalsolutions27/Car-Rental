import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Booking Submitted",
  description: "Your booking request has been submitted to RoadGo Rentals."
};

type SuccessPageProps = {
  searchParams?: {
    ref?: string;
    vehicle?: string;
    from?: string;
    to?: string;
    mode?: string;
    payment?: string;
    customer?: string;
  };
};

export default function BookingSuccessPage({ searchParams }: SuccessPageProps) {
  return (
    <section className="container-width py-20">
      <Card className="mx-auto max-w-2xl border-emerald-400/30 bg-emerald-500/10">
        <CardContent className="space-y-5 p-8">
          <div className="flex items-center gap-2 text-emerald-200">
            <CheckCircle2 className="h-5 w-5" />
            Booking Submitted
          </div>
          <h1 className="text-3xl text-white">Thank you! We will contact you within 30 minutes.</h1>
          <div className="grid gap-2 rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-zinc-200">
            <p>
              Reference: <span className="font-semibold text-white">{searchParams?.ref ?? "RG-XXXX"}</span>
            </p>
            <p>
              Customer: <span className="font-semibold text-white">{searchParams?.customer ?? "-"}</span>
            </p>
            <p>
              Vehicle: <span className="font-semibold text-white">{searchParams?.vehicle ?? "-"}</span>
            </p>
            <p>
              Rental Dates:{" "}
              <span className="font-semibold text-white">
                {searchParams?.from ?? "-"} to {searchParams?.to ?? "-"}
              </span>
            </p>
            <p>
              Mode: <span className="font-semibold text-white">{searchParams?.mode ?? "-"}</span>
            </p>
            <p>
              Payment: <span className="font-semibold text-white">{searchParams?.payment ?? "-"}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/fleet">
              <Button variant="outline">Browse More Units</Button>
            </Link>
            <Link href="/">
              <Button>Back to Home</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
