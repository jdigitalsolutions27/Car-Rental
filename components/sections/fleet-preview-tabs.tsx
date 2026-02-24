"use client";

import { motion } from "framer-motion";

import { VehicleCard } from "@/components/fleet/vehicle-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Vehicle } from "@/lib/types";

export function FleetPreviewTabs({ cars, motorcycles }: { cars: Vehicle[]; motorcycles: Vehicle[] }) {
  return (
    <Tabs defaultValue="motorcycles">
      <TabsList>
        <TabsTrigger value="cars">Cars</TabsTrigger>
        <TabsTrigger value="motorcycles">Motorcycles</TabsTrigger>
      </TabsList>
      <TabsContent value="cars">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {cars.map((vehicle) => (
            <VehicleCard key={vehicle.slug} vehicle={vehicle} />
          ))}
        </motion.div>
      </TabsContent>
      <TabsContent value="motorcycles">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {motorcycles.map((vehicle) => (
            <VehicleCard key={vehicle.slug} vehicle={vehicle} />
          ))}
        </motion.div>
      </TabsContent>
    </Tabs>
  );
}
