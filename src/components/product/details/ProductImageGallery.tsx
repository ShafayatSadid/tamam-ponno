"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "@/lib/utils";

export default function ProductImageGallery({
  images = [],
  alt = "Product",
}: {
  images: string[];
  alt: string;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  const displayImages = images.length > 0 ? images : ["/images/placeholder.jpg"];

  return (
    <div className="w-full">
      {/* Main Image Slider */}
      <div className="overflow-hidden rounded-xl border border-border/50 bg-secondary/10" ref={emblaRef}>
        <div className="flex">
          {displayImages.map((img, i) => (
            <div key={i} className="relative flex-[0_0_100%] min-w-0 aspect-[3/4] md:aspect-square">
              <Image
                src={img}
                alt={`${alt} - ${i + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={i === 0}
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3 mt-4">
          {displayImages.map((img, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              className={cn(
                "relative aspect-square rounded-md overflow-hidden border-2 transition-all",
                selectedIndex === i ? "border-primary" : "border-transparent hover:border-border"
              )}
            >
              <Image
                src={img}
                alt={`${alt} thumbnail ${i + 1}`}
                fill
                sizes="100px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}