"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { getCategories, Category } from "@/lib/api/categoryApi";

// ইংরেজি নাম থেকে বাংলা নাম খোঁজার জন্য একটি ছোট ম্যাপ (কারণ ডাটাবেসে nameBn নেই)
const bnNames: Record<string, string> = {
  Jubba: "জুব্বা",
  Panjabi: "পাঞ্জাবি",
  Borkha: "বোরখা",
  "T-Shirt": "টি-শার্ট",
  Abaya: "আবায়া",
  Pant: "প্যান্ট",
};

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // API থেকে ডাটা ফেচ করা
  useEffect(() => {
    async function fetchCategories() {
      try {
        setLoading(true);
        const data = await getCategories();
        setCategories(data);
      } catch (err: any) {
        setError(err.message || "ক্যাটাগরি লোড করতে সমস্যা হয়েছে");
      } finally {
        setLoading(false);
      }
    }
    fetchCategories();
  }, []);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      containScroll: "trimSnaps",
    },
    [
      Autoplay({
        delay: 3000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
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

  // ১. লোডিং স্টেট (Skeleton)
  if (loading) {
    return (
      <section className="py-16 md:py-24 bg-background w-full">
        <div className="mx-auto w-full max-w-[1440px] px-4 md:px-8">
          <div className="flex flex-col items-center justify-center mb-10 md:mb-14">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-[0.1em] text-foreground font-heading">
              Top Categories
            </h2>
            <div className="w-16 h-[2px] bg-accent mt-4 rounded-full" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col gap-4">
                <div className="aspect-[3/4] bg-secondary/40 rounded-md w-full" />
                <div className="h-4 bg-secondary/40 rounded w-3/4 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ২. এরর স্টেট
  if (error) {
    return (
      <section className="py-16 text-center text-destructive font-medium">
        <p>{error}</p>
      </section>
    );
  }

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
                  key={cat._id}
                  className="flex-[0_0_45%] sm:flex-[0_0_35%] md:flex-[0_0_28%] lg:flex-[0_0_22%] xl:flex-[0_0_calc(100%/4.5)] pl-4 md:pl-6 min-w-0"
                >
                  <Link href={`/products?category=${cat.slug}`} className="group/card block">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-secondary/20 mb-4">
                      <Image
                        src={cat.image || "/images/placeholder.jpg"}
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
                      {/* বাংলা নাম ম্যাপিং থেকে আসছে */}
                      <p className="text-sm text-muted-foreground font-bangla mt-1">
                        {bnNames[cat.name] || cat.name}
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