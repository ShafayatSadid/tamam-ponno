"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import { FiShoppingBag } from "react-icons/fi";
import { getProducts } from "@/lib/api/productApi";
import { Product } from "@/types/product";

export default function BestSellers() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // API থেকে ডাটা ফেচ করা
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        // bestSeller=true প্যারামিটার দিয়ে API কল করা হলো
        const data = await getProducts({ bestSeller: "true" });
        setProducts(data);
      } catch (err: any) {
        setError(err.message || "প্রোডাক্ট লোড করতে সমস্যা হয়েছে");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      containScroll: "trimSnaps",
    },
    [
      Autoplay({
        delay: 4500, // বেস্ট সেলার স্লাইডের জন্য ৪.৫ সেকেন্ড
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
      <section className="py-16 md:py-24 bg-secondary/10 w-full border-t border-border/40">
        <div className="mx-auto w-full max-w-[1440px] px-4 md:px-8">
          <div className="flex flex-col items-center justify-center mb-10 md:mb-14">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-[0.1em] text-foreground font-heading">
              Best Sellers
            </h2>
            <div className="w-16 h-[2px] bg-accent mt-4 rounded-full" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col gap-4">
                <div className="aspect-[3/4] bg-secondary/40 rounded-md w-full" />
                <div className="h-4 bg-secondary/40 rounded w-3/4 mx-auto" />
                <div className="h-4 bg-secondary/40 rounded w-1/2 mx-auto" />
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
      <section className="py-16 text-center text-destructive font-medium bg-secondary/10">
        <p>{error}</p>
      </section>
    );
  }

  // ৩. ডাটা না থাকলে
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="py-16 md:py-24 bg-secondary/10 w-full border-t border-border/40">
      <div className="mx-auto w-full max-w-[1440px] px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center mb-10 md:mb-14">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-[0.1em] text-foreground font-heading">
            Best Sellers
          </h2>
          <div className="w-16 h-[2px] bg-accent mt-4 rounded-full" />
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4 md:-ml-6">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="flex-[0_0_65%] sm:flex-[0_0_45%] md:flex-[0_0_33.33%] lg:flex-[0_0_25%] pl-4 md:pl-6 min-w-0"
                >
                  <Link href={`/products/${product.slug}`} className="group/card block flex flex-col h-full">
                    
                    {/* Image Container with Blur & Cart Icon */}
                    <div className="relative w-full aspect-[3/4] overflow-hidden rounded-md bg-secondary/20 mb-4 group/card">
                      <Image
                        src={product.images[0] || "/images/placeholder.jpg"}
                        alt={product.name}
                        fill
                        className="object-cover transition-all duration-500 group-hover/card:scale-105 group-hover/card:brightness-[0.6] group-hover/card:blur-[2px]"
                        sizes="(max-width: 768px) 65vw, (max-width: 1200px) 33vw, 25vw"
                      />
                      
                      {/* Hover Cart Icon */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all duration-300 transform translate-y-4 group-hover/card:translate-y-0">
                        <div className="bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg text-primary hover:bg-primary hover:text-white transition-colors">
                          <FiShoppingBag className="w-6 h-6" />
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
          <Link href="/products?sort=best-selling">
            <Button 
              variant="outline" 
              className="rounded-full px-8 py-6 text-sm font-semibold tracking-wide uppercase border-border hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              View All Best Sellers
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
}