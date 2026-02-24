"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calculator, CheckCircle2 } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { dayDiff, formatPHP } from "@/lib/utils";

const quoteSchema = z.object({
  vehicleType: z.enum(["car", "motorcycle"]),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  mode: z.enum(["pickup", "delivery"]),
  location: z.string().min(2, "Location is required"),
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(7, "Phone is required")
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

type QuoteSummary = {
  days: number;
  estimate: number;
  savings: number;
  vehicleType: "car" | "motorcycle";
};

const baseRates = {
  car: { daily: 2800, weekly: 17300, monthly: 65000 },
  motorcycle: { daily: 900, weekly: 5500, monthly: 20000 }
};

function estimateCost(vehicleType: "car" | "motorcycle", days: number) {
  const rate = baseRates[vehicleType];
  if (days <= 0) return { estimate: 0, savings: 0 };

  const monthlyUnits = Math.floor(days / 30);
  const afterMonthly = days % 30;
  const weeklyUnits = Math.floor(afterMonthly / 7);
  const dayUnits = afterMonthly % 7;

  const estimate = monthlyUnits * rate.monthly + weeklyUnits * rate.weekly + dayUnits * rate.daily;
  const baseWithoutSavings = days * rate.daily;
  const savings = Math.max(baseWithoutSavings - estimate, 0);

  return { estimate, savings };
}

function defaultDate(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().split("T")[0];
}

export function InstantQuoteModal() {
  const [summary, setSummary] = useState<QuoteSummary | null>(null);
  const [toastOpen, setToastOpen] = useState(false);

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      vehicleType: "car",
      startDate: defaultDate(0),
      endDate: defaultDate(2),
      mode: "pickup",
      location: "Tacloban City",
      name: "",
      phone: ""
    }
  });

  const values = form.watch();
  const liveQuote = useMemo(() => {
    const days = dayDiff(values.startDate ?? "", values.endDate ?? "");
    const { estimate, savings } = estimateCost(values.vehicleType ?? "car", days);
    return { days, estimate, savings };
  }, [values.endDate, values.startDate, values.vehicleType]);

  const onSubmit = (data: QuoteFormValues) => {
    const days = dayDiff(data.startDate, data.endDate);
    const { estimate, savings } = estimateCost(data.vehicleType, days);
    setSummary({ days, estimate, savings, vehicleType: data.vehicleType });
    setToastOpen(true);
    setTimeout(() => setToastOpen(false), 2400);
  };

  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            className="fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-glass transition hover:-translate-y-1 md:bottom-6 md:right-6"
          >
            <Calculator className="h-4 w-4" />
            Get Instant Quote
          </button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Get Instant Quote</DialogTitle>
            <DialogDescription>
              Limited units available today. Get an estimate and send your booking details in one step.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            <div className="grid gap-2 md:grid-cols-2">
              <div>
                <Label htmlFor="vehicleType">Vehicle Type</Label>
                <Select id="vehicleType" {...form.register("vehicleType")}>
                  <option value="car">Car</option>
                  <option value="motorcycle">Motorcycle</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="mode">Pickup / Delivery</Label>
                <Select id="mode" {...form.register("mode")}>
                  <option value="pickup">Pickup</option>
                  <option value="delivery">Delivery</option>
                </Select>
              </div>
            </div>
            <div className="grid gap-2 md:grid-cols-2">
              <div>
                <Label htmlFor="startDate">Start Date</Label>
                <Input id="startDate" type="date" {...form.register("startDate")} />
              </div>
              <div>
                <Label htmlFor="endDate">End Date</Label>
                <Input id="endDate" type="date" {...form.register("endDate")} />
              </div>
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input id="location" placeholder="Tacloban City" {...form.register("location")} />
            </div>
            <div className="grid gap-2 md:grid-cols-2">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Juan Dela Cruz" {...form.register("name")} />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" placeholder="+63 9xx xxx xxxx" {...form.register("phone")} />
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-secondary/30 p-4">
              <p className="text-xs uppercase tracking-widest text-zinc-400">Estimated total</p>
              <p className="mt-1 text-2xl font-semibold text-white">
                {liveQuote.days > 0 ? formatPHP(liveQuote.estimate) : "Select valid dates"}
              </p>
              <p className="mt-2 text-sm text-zinc-300">
                {liveQuote.days} day(s)
                {liveQuote.savings > 0 ? ` • Save ${formatPHP(liveQuote.savings)} on weekly/monthly pricing` : ""}
              </p>
            </div>

            <Button type="submit" className="w-full">
              Compute Quote
            </Button>
          </form>
          {summary ? (
            <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-100">
              {summary.vehicleType === "car" ? "Car" : "Motorcycle"} quote ready for {summary.days} day(s):{" "}
              <span className="font-semibold">{formatPHP(summary.estimate)}</span>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
      {toastOpen ? (
        <div className="fixed right-4 top-20 z-50 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-600/20 px-4 py-3 text-sm text-emerald-100 shadow-glass">
          <CheckCircle2 className="h-4 w-4" />
          Quote generated successfully
        </div>
      ) : null}
    </>
  );
}
