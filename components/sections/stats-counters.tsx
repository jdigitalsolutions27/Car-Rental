"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ label, value, suffix = "" }: { label: string; value: number; suffix?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const frameRate = 16;
    const increment = value / (duration / frameRate);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(current));
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-white/10 bg-white/5 p-5"
    >
      <p className="text-3xl font-semibold text-white">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-zinc-300">{label}</p>
    </motion.div>
  );
}

export function StatsCounters() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Counter label="Years in service" value={8} suffix="+" />
      <Counter label="Vehicles" value={24} suffix="+" />
      <Counter label="Happy customers" value={3500} suffix="+" />
    </div>
  );
}
