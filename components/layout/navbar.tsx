"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { BrandLogo } from "@/components/layout/brand-logo";
import { brand } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/fleet", label: "Fleet" },
  { href: "/book", label: "Book" },
  { href: "/packages", label: "Packages" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export function Navbar({ minimal = false }: { minimal?: boolean }) {
  const [open, setOpen] = useState(false);
  const items = minimal ? navItems.filter((item) => item.label === "Home" || item.label === "Book") : navItems;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/35 backdrop-blur-xl">
      <div className="container-width flex h-16 items-center justify-between">
        <Link href="/" aria-label={`${brand.name} Home`}>
          <BrandLogo animated />
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-zinc-200 transition hover:text-primary">
              {item.label}
            </Link>
          ))}
          <Link href="/book">
            <Button size="sm">Book Now</Button>
          </Link>
        </nav>
        <button
          type="button"
          className="rounded-lg border border-white/10 p-2 text-zinc-100 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Open menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <div className={cn("md:hidden", open ? "block" : "hidden")}>
        <div className="container-width mb-4 flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/70 p-3 backdrop-blur">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm text-zinc-100 transition hover:bg-white/10"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/book" onClick={() => setOpen(false)} className="mt-1">
            <Button size="sm" className="w-full">
              Book Now
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
