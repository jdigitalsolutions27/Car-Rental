import Link from "next/link";
import { MessageCircle, MessageSquare, CalendarDays } from "lucide-react";

import { brand } from "@/lib/constants";

export function MobileStickyActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/80 p-2 backdrop-blur md:hidden">
      <div className="grid grid-cols-3 gap-2">
        <Link
          href="/book"
          className="flex items-center justify-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground"
        >
          <CalendarDays className="h-4 w-4" />
          Book Now
        </Link>
        <a
          href={brand.messengerUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1 rounded-lg bg-secondary px-3 py-2 text-xs font-medium text-zinc-100"
        >
          <MessageSquare className="h-4 w-4" />
          Messenger
        </a>
        <a
          href={brand.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1 rounded-lg bg-secondary px-3 py-2 text-xs font-medium text-zinc-100"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
