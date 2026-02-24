"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { brand } from "@/lib/constants";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  animated?: boolean;
  className?: string;
};

export function BrandLogo({ animated = false, className }: BrandLogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0.8 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <Image src="/brand/roadgo-mark.svg" alt="RoadGo Logo" width={30} height={30} className="rounded-lg" priority />
      </motion.div>
      <motion.span
        initial={animated ? { y: 4, opacity: 0 } : false}
        animate={animated ? { y: 0, opacity: 1 } : false}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={cn(
          "text-lg font-semibold tracking-wide text-white",
          animated ? "brand-shine" : ""
        )}
      >
        {brand.name}
      </motion.span>
    </div>
  );
}
