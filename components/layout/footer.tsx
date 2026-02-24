import Link from "next/link";
import Image from "next/image";

import { brand } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40 pb-24 pt-12 md:pb-8">
      <div className="container-width grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Image src="/brand/roadgo-mark.svg" alt="RoadGo logo" width={26} height={26} className="rounded-md" />
            <p className="text-lg font-semibold text-white">{brand.name}</p>
          </div>
          <p className="mt-3 text-sm text-zinc-300">{brand.area}</p>
          <p className="mt-1 text-sm text-zinc-300">{brand.phone}</p>
          <p className="mt-1 text-sm text-zinc-300">{brand.email}</p>
        </div>
        <div>
          <p className="font-medium text-zinc-100">Quick Links</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-zinc-300">
            <Link href="/fleet" className="hover:text-primary">
              Fleet
            </Link>
            <Link href="/book" className="hover:text-primary">
              Book
            </Link>
            <Link href="/packages" className="hover:text-primary">
              Packages
            </Link>
            <Link href="/policies" className="hover:text-primary">
              Policies
            </Link>
          </div>
        </div>
        <div>
          <p className="font-medium text-zinc-100">Sales Note</p>
          <p className="mt-3 text-sm text-zinc-300">
            This demo is intentionally built to reduce repetitive chat inquiries and turn clicks into bookings 24/7.
          </p>
        </div>
      </div>
    </footer>
  );
}
