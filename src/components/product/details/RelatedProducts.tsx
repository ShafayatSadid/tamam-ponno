"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { Product } from "@/types/product";
import ProductCard from "@/components/shared/ProductCard"; // আপনার আলাদা করা ProductCard

export default function RelatedProducts({ products }: { products: Product[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  if (products.length === 0) return null;

  return (
    <section className="w-full">
      <div className="flex flex-col items-center justify-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-[0.1em] text-foreground font-heading">
          You May Also Like
        </h2>
        <div className="w-16 h-[2px] bg-accent mt-4 rounded-full" />
      </div>

      <div className="relative group">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4 md:-ml-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="flex-[0_0_50%] sm:flex-[0_0_33.33%] lg:flex-[0_0_25%] pl-4 md:pl-6 min-w-0"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={scrollPrev}
          disabled={!prevBtnEnabled}
          className="hidden md:flex absolute -left-5 top-[35%] -translate-y-1/2 z-10 w-10 h-10 items-center justify-center rounded-full bg-background border border-border shadow-md text-foreground hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-0 disabled:cursor-not-allowed"
        >
          <IoChevronBack className="w-5 h-5" />
        </button>
        <button
          onClick={scrollNext}
          disabled={!nextBtnEnabled}
          className="hidden md:flex absolute -right-5 top-[35%] -translate-y-1/2 z-10 w-10 h-10 items-center justify-center rounded-full bg-background border border-border shadow-md text-foreground hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-0 disabled:cursor-not-allowed"
        >
          <IoChevronForward className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}