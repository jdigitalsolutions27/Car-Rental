import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { mockAdminBookings } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Admin Demo",
  description: "Demo-only admin view of recent booking requests with status and actions."
};

function statusVariant(status: "Pending" | "Confirmed" | "Completed") {
  if (status === "Pending") return "warning";
  if (status === "Confirmed") return "success";
  return "secondary";
}

export default function AdminDemoPage() {
  return (
    <section className="container-width py-12">
      <p className="text-xs uppercase tracking-[0.2em] text-primary">Admin Demo</p>
      <h1 className="mt-3 text-4xl text-white md:text-5xl">Recent Bookings (UI Only)</h1>

      <Card className="mt-8 overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-white/5">
                <tr>
                  <th className="p-4">Booking ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Vehicle</th>
                  <th className="p-4">Dates</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockAdminBookings.map((booking) => (
                  <tr key={booking.id} className="border-t border-white/10">
                    <td className="p-4 text-zinc-200">{booking.id}</td>
                    <td className="p-4 text-zinc-200">{booking.customer}</td>
                    <td className="p-4 text-zinc-200">{booking.vehicle}</td>
                    <td className="p-4 text-zinc-200">
                      {booking.from} to {booking.to}
                    </td>
                    <td className="p-4">
                      <Badge variant={statusVariant(booking.status)}>{booking.status}</Badge>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          View
                        </Button>
                        <Button size="sm">Approve</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
