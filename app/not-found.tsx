import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container-width py-24 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">404</p>
      <h1 className="mt-2 text-4xl text-white">Page not found</h1>
      <p className="mt-3 text-zinc-300">The page you requested is unavailable.</p>
      <Link href="/" className="mt-6 inline-block">
        <Button>Return Home</Button>
      </Link>
    </section>
  );
}
