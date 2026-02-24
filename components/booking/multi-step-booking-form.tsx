"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Vehicle } from "@/lib/types";

const bookingSchema = z.object({
  vehicleSlug: z.string().min(1, "Please select a vehicle"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  serviceMode: z.enum(["pickup", "delivery"]),
  location: z.string().min(2, "Pickup / delivery location is required"),
  fullName: z.string().min(2, "Full name is required"),
  phone: z.string().min(7, "Phone is required"),
  email: z.string().email("Valid email is required"),
  paymentMethod: z.enum(["gcash", "bank"]),
  note: z.string().optional()
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const stepTitles = ["Select vehicle", "Dates & logistics", "Customer details", "Review & submit"];

function defaultDate(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().split("T")[0];
}

export function MultiStepBookingForm({
  vehicles,
  initialVehicleSlug
}: {
  vehicles: Vehicle[];
  initialVehicleSlug?: string;
}) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [idAttachmentName, setIdAttachmentName] = useState("");

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      vehicleSlug: initialVehicleSlug ?? vehicles[0]?.slug ?? "",
      startDate: defaultDate(1),
      endDate: defaultDate(3),
      serviceMode: "pickup",
      location: "Tacloban City",
      fullName: "",
      phone: "",
      email: "",
      paymentMethod: "gcash",
      note: ""
    }
  });

  const values = form.watch();
  const selectedVehicle = vehicles.find((vehicle) => vehicle.slug === values.vehicleSlug);

  const stepFields: Record<number, (keyof BookingFormValues)[]> = {
    1: ["vehicleSlug"],
    2: ["startDate", "endDate", "serviceMode", "location"],
    3: ["fullName", "phone", "email", "paymentMethod"],
    4: []
  };

  async function nextStep() {
    const valid = await form.trigger(stepFields[step]);
    if (valid) setStep((value) => Math.min(value + 1, 4));
  }

  function previousStep() {
    setStep((value) => Math.max(value - 1, 1));
  }

  function onSubmit(data: BookingFormValues) {
    const bookingRef = `RG-${Math.floor(1000 + Math.random() * 9000)}`;
    const params = new URLSearchParams({
      ref: bookingRef,
      vehicle: selectedVehicle?.name ?? data.vehicleSlug,
      from: data.startDate,
      to: data.endDate,
      mode: data.serviceMode,
      payment: data.paymentMethod.toUpperCase(),
      customer: data.fullName
    });
    router.push(`/book/success?${params.toString()}`);
  }

  return (
    <Card className="border-white/10 bg-card/90">
      <CardHeader>
        <CardTitle className="text-xl">{stepTitles[step - 1]}</CardTitle>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {stepTitles.map((title, index) => {
            const active = index + 1 <= step;
            return (
              <div
                key={title}
                className={`rounded-lg px-2 py-2 text-center text-xs ${
                  active ? "bg-primary text-primary-foreground" : "bg-secondary text-zinc-300"
                }`}
              >
                {index + 1}
              </div>
            );
          })}
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {step === 1 ? (
            <div className="space-y-4">
              <div>
                <Label htmlFor="vehicleSlug">Vehicle</Label>
                <Select id="vehicleSlug" {...form.register("vehicleSlug")}>
                  {vehicles.map((vehicle) => (
                    <option key={vehicle.slug} value={vehicle.slug}>
                      {vehicle.name} - PHP {vehicle.pricePerDay}/day
                    </option>
                  ))}
                </Select>
                {form.formState.errors.vehicleSlug ? (
                  <p className="mt-1 text-xs text-rose-300">{form.formState.errors.vehicleSlug.message}</p>
                ) : null}
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-200">
                Limited units available today. Submit your request now to secure your preferred schedule.
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="startDate">Start Date</Label>
                <Input id="startDate" type="date" {...form.register("startDate")} />
              </div>
              <div>
                <Label htmlFor="endDate">End Date</Label>
                <Input id="endDate" type="date" {...form.register("endDate")} />
              </div>
              <div>
                <Label htmlFor="serviceMode">Pickup / Delivery</Label>
                <Select id="serviceMode" {...form.register("serviceMode")}>
                  <option value="pickup">Pickup</option>
                  <option value="delivery">Delivery</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="location">Location</Label>
                <Input id="location" placeholder="Tacloban City" {...form.register("location")} />
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" placeholder="Juan Dela Cruz" {...form.register("fullName")} />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" placeholder="+63 9xx xxx xxxx" {...form.register("phone")} />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="you@email.com" {...form.register("email")} />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <Select id="paymentMethod" {...form.register("paymentMethod")}>
                    <option value="gcash">GCash</option>
                    <option value="bank">Bank Transfer</option>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="idUpload">Optional ID Upload (mock)</Label>
                <Input
                  id="idUpload"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(event) => setIdAttachmentName(event.target.files?.[0]?.name ?? "")}
                />
                {idAttachmentName ? <p className="mt-1 text-xs text-zinc-300">Attached: {idAttachmentName}</p> : null}
              </div>
              <div>
                <Label htmlFor="note">Additional Note</Label>
                <Textarea id="note" placeholder="Special request or itinerary notes" {...form.register("note")} />
              </div>
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-200">
              <div className="flex items-center gap-2 text-primary">
                <CheckCircle2 className="h-4 w-4" />
                Review before submitting
              </div>
              <div className="grid gap-2 md:grid-cols-2">
                <p>
                  Vehicle: <span className="font-medium text-white">{selectedVehicle?.name}</span>
                </p>
                <p>
                  Dates:{" "}
                  <span className="font-medium text-white">
                    {values.startDate} to {values.endDate}
                  </span>
                </p>
                <p>
                  Mode: <span className="font-medium text-white">{values.serviceMode}</span>
                </p>
                <p>
                  Location: <span className="font-medium text-white">{values.location}</span>
                </p>
                <p>
                  Customer: <span className="font-medium text-white">{values.fullName}</span>
                </p>
                <p>
                  Payment: <span className="font-medium text-white">{values.paymentMethod.toUpperCase()}</span>
                </p>
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap justify-between gap-2">
            <Button type="button" variant="outline" onClick={previousStep} disabled={step === 1}>
              Previous
            </Button>
            {step < 4 ? (
              <Button type="button" onClick={nextStep}>
                Continue
              </Button>
            ) : (
              <Button type="submit">Submit Booking Request</Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
