"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { ImageWithFallback } from "@/components/shared/image-with-fallback";
import { fallbackVehicleImages } from "@/lib/constants";

export function VehicleGallery({
  images,
  name,
  type
}: {
  images: string[];
  name: string;
  type: "car" | "motorcycle";
}) {
  const [active, setActive] = useState(0);
  const fallbackSrc = type === "motorcycle" ? fallbackVehicleImages.motorcycle : fallbackVehicleImages.car;

  const previous = () => setActive((value) => (value === 0 ? images.length - 1 : value - 1));
  const next = () => setActive((value) => (value === images.length - 1 ? 0 : value + 1));

  return (
    <div className="space-y-3">
      <div className="relative h-72 overflow-hidden rounded-2xl border border-white/10 md:h-[420px]">
        <ImageWithFallback
          src={images[active]}
          fallbackSrc={fallbackSrc}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 60vw"
        />
        <button
          type="button"
          onClick={previous}
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2 text-white"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2 text-white"
          aria-label="Next image"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            className={`relative h-20 overflow-hidden rounded-xl border ${
              index === active ? "border-primary" : "border-white/10"
            }`}
            onClick={() => setActive(index)}
            aria-label={`Show image ${index + 1}`}
          >
            <ImageWithFallback
              src={image}
              fallbackSrc={fallbackSrc}
              alt={`${name} ${index + 1}`}
              fill
              className="object-cover"
              sizes="30vw"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
