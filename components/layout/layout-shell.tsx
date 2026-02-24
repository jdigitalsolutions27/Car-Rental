"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { InstantQuoteModal } from "@/components/layout/instant-quote-modal";
import { MobileStickyActions } from "@/components/layout/mobile-sticky-actions";
import { Navbar } from "@/components/layout/navbar";
import { RouteTransition } from "@/components/layout/route-transition";

export function LayoutShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAds = pathname.startsWith("/ads");
  const isAdminDemo = pathname.startsWith("/admin-demo");

  return (
    <>
      <Navbar minimal={isAds} />
      <RouteTransition>
        <main>{children}</main>
      </RouteTransition>
      {!isAds && !isAdminDemo ? <Footer /> : null}
      {!isAds ? <InstantQuoteModal /> : null}
      {!isAds ? <MobileStickyActions /> : null}
    </>
  );
}
