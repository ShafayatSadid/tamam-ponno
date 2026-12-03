"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay"; // নতুন ইমপোর্ট
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

const categories = [
  { id: 1, name: "Jubba", nameBn: "জুব্বা", slug: "jubba", image: "/images/jubba.jpg" },
  { id: 2, name: "Panjabi", nameBn: "পাঞ্জাবি", slug: "panjabi", image: "/images/panjabi.jpg" },
  { id: 3, name: "Borkha", nameBn: "বোরখা", slug: "borkha", image: "/images/borkha.jpg" },
  { id: 4, name: "T-Shirt", nameBn: "টি-শার্ট", slug: "t-shirt", image: "/images/panjabi.jpg" },
  { id: 5, name: "Abaya", nameBn: "আবায়া", slug: "abaya", image: "/images/panjabi.jpg" },
  { id: 6, name: "Pant", nameBn: "প্যান্ট", slug: "pant", image: "/images/panjabi.jpg" },
];

export default function Categories() {
  // Autoplay প্লাগইন যোগ করা হলো
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      containScroll: "trimSnaps",
    },
    [
      Autoplay({
        delay: 3000, // ৩ সেকেন্ড পর পর স্লাইড হবে
        stopOnInteraction: false, // ইউজার ক্লিক করলেও অটো স্লাইড বন্ধ হবে না
        stopOnMouseEnter: true, // মাউস উপরে রাখলে স্লাইড থেমে যাবে
      }),
    ]
  );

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

  return (
    <section className="py-16 md:py-24 bg-background w-full">
      <div className="mx-auto w-full max-w-[1440px] px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center mb-10 md:mb-14">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-[0.1em] text-foreground font-heading">
            Top Categories
          </h2>
          <div className="w-16 h-[2px] bg-accent mt-4 rounded-full" />
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4 md:-ml-6">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex-[0_0_45%] sm:flex-[0_0_35%] md:flex-[0_0_28%] lg:flex-[0_0_22%] xl:flex-[0_0_calc(100%/4.5)] pl-4 md:pl-6 min-w-0"
                >
                  <Link href={`/products?category=${cat.slug}`} className="group/card block">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-secondary/20 mb-4">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        className="object-cover transition-transform duration-700 ease-in-out group-hover/card:scale-105"
                        sizes="(max-width: 768px) 45vw, (max-width: 1200px) 25vw, 22vw"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover/card:bg-black/0 transition-colors duration-500" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-base md:text-lg font-semibold text-foreground group-hover/card:text-primary transition-colors font-heading">
                        {cat.name}
                      </h3>
                      <p className="text-sm text-muted-foreground font-bangla mt-1">
                        {cat.nameBn}
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows (Outside the Images) */}
          <button
            onClick={scrollPrev}
            disabled={!prevBtnEnabled}
            className="hidden md:flex absolute -left-6 top-[40%] -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-background border border-border shadow-md text-foreground hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-0 disabled:cursor-not-allowed"
          >
            <IoChevronBack className="w-6 h-6" />
          </button>
          
          <button
            onClick={scrollNext}
            disabled={!nextBtnEnabled}
            className="hidden md:flex absolute -right-6 top-[40%] -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-background border border-border shadow-md text-foreground hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-0 disabled:cursor-not-allowed"
          >
            <IoChevronForward className="w-6 h-6" />
          </button>
        </div>

      </div>
    </section>
  );
}