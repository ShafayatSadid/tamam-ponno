"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay"; // নতুন ইমপোর্ট
import { IoChevronBack, IoChevronForward, IoBagAddOutline } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import { CiShoppingCart } from "react-icons/ci";

// ডামি ডাটা (পরে API থেকে আসবে)
const products = [
  {
    id: 1,
    name: "Premium Cotton Panjabi",
    slug: "premium-cotton-panjabi",
    price: 1990,
    oldPrice: 2500,
    image: "/images/panjabi.jpg",
  },
  {
    id: 2,
    name: "Classic Navy Blue Jubba",
    slug: "classic-navy-blue-jubba",
    price: 2490,
    oldPrice: null,
    image: "/images/jubba.jpg",
  },
  {
    id: 3,
    name: "Elegant Black Borkha",
    slug: "elegant-black-borkha",
    price: 3500,
    oldPrice: 4000,
    image: "/images/borkha.jpg",
  },
  {
    id: 4,
    name: "Minimalist White T-Shirt",
    slug: "minimalist-white-tshirt",
    price: 890,
    oldPrice: 1200,
    image: "/images/panjabi.jpg",
  },
  {
    id: 5,
    name: "Classic Fit Abaya",
    slug: "classic-fit-abaya",
    price: 2990,
    oldPrice: 3500,
    image: "/images/borkha.jpg",
  },
];

export default function NewArrivals() {
  // Autoplay প্লাগইন যোগ করা হলো
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      containScroll: "trimSnaps",
    },
    [
      Autoplay({
        delay: 4000, // ৪ সেকেন্ড পর পর স্লাইড হবে (প্রোডাক্ট দেখার জন্য একটু বেশি সময়)
        stopOnInteraction: false,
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
            New Arrivals
          </h2>
          <div className="w-16 h-[2px] bg-accent mt-4 rounded-full" />
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4 md:-ml-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex-[0_0_65%] sm:flex-[0_0_45%] md:flex-[0_0_33.33%] lg:flex-[0_0_25%] pl-4 md:pl-6 min-w-0"
                >
                  <Link href={`/products/${product.slug}`} className="group/card block flex flex-col h-full">
                    
                    {/* Image Container with Blur & Cart Icon */}
                    <div className="relative w-full aspect-[3/4] overflow-hidden rounded-md bg-secondary/20 mb-4 group/card">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-all duration-500 group-hover/card:scale-105 group-hover/card:brightness-[0.6] group-hover/card:blur-[2px]"
                        sizes="(max-width: 768px) 65vw, (max-width: 1200px) 33vw, 25vw"
                      />
                      
                      {/* Hover Cart Icon */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all duration-300 transform translate-y-4 group-hover/card:translate-y-0">
                        <div className="bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg text-primary hover:bg-primary hover:text-white transition-colors">
                          <CiShoppingCart className="w-6 h-6" />
                        </div>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col text-center mt-auto">
                      <h3 className="text-sm md:text-base font-semibold text-foreground group-hover/card:text-primary transition-colors truncate">
                        {product.name}
                      </h3>
                      
                      {/* Prices */}
                      <div className="flex items-center justify-center gap-2 mt-2">
                        <span className="text-base md:text-lg font-bold text-foreground">
                          ৳ {product.price}
                        </span>
                        {product.oldPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ৳ {product.oldPrice}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows (Desktop Only) */}
          <button
            onClick={scrollPrev}
            disabled={!prevBtnEnabled}
            className="hidden md:flex absolute -left-6 top-[35%] -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-background border border-border shadow-md text-foreground hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-0 disabled:cursor-not-allowed"
          >
            <IoChevronBack className="w-6 h-6" />
          </button>
          
          <button
            onClick={scrollNext}
            disabled={!nextBtnEnabled}
            className="hidden md:flex absolute -right-6 top-[35%] -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-background border border-border shadow-md text-foreground hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-0 disabled:cursor-not-allowed"
          >
            <IoChevronForward className="w-6 h-6" />
          </button>
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-12 md:mt-16">
          <Link href="/products">
            <Button 
              variant="outline" 
              className="rounded-full px-8 py-6 text-sm font-semibold tracking-wide uppercase border-border hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              View All Products
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
}