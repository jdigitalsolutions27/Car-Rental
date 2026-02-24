import { cn } from "@/lib/utils";

const days = Array.from({ length: 30 }, (_, index) => index + 1);

export function AvailabilityCalendar({ seed }: { seed: number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-sm font-medium text-white">Mock Availability Calendar</p>
      <p className="mt-1 text-xs text-zinc-400">Green means likely available dates for this unit.</p>
      <div className="mt-4 grid grid-cols-7 gap-2">
        {days.map((day) => {
          const status = (day + seed) % 5 === 0 ? "busy" : "free";
          return (
            <div
              key={day}
              className={cn(
                "rounded-md border p-2 text-center text-xs",
                status === "free"
                  ? "border-emerald-400/30 bg-emerald-500/20 text-emerald-100"
                  : "border-rose-400/30 bg-rose-500/20 text-rose-100"
              )}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
}
