"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { IoChevronBack, IoChevronForward, IoStar } from "react-icons/io5";
import { Loader2 } from "lucide-react";

// টাইপ ডিফাইন
interface Review {
  _id: string;
  name: string;
  profession: string;
  review: string;
  rating: number;
  image: string;
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // API থেকে ডাটা ফেচ
  useEffect(() => {
    async function fetchReviews() {
      try {
        // ✅ API URL এখানে চেক করুন
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        console.log("Fetching reviews from:", `${apiUrl}/reviews`);

        const res = await fetch(`${apiUrl}/reviews`);

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        console.log("Reviews data received:", data); // ✅ কনসোলে ডাটা দেখতে পাবেন

        // ✅ ডাটা অ্যারে কিনা চেক করুন
        if (Array.isArray(data)) {
          setReviews(data);
        } else {
          console.error("Expected an array but got:", typeof data);
          setError("Invalid data format received");
        }
      } catch (err: any) {
        console.error("Error fetching reviews:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchReviews();
  }, []);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { align: "start", containScroll: "trimSnaps", loop: true },
    [
      Autoplay({
        delay: 5000,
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

  // লোডিং স্টেট
  if (loading) {
    return (
      <section className="py-16 bg-background w-full">
        <div className="flex justify-center"><Loader2 className="animate-spin text-primary w-8 h-8" /></div>
      </section>
    );
  }

  // এরর বা কোনো রিভিউ না থাকলে দেখাবে না
  if (error || reviews.length === 0) {
    return null;
  }

  return (
    <section className="py-16 md:py-24 bg-background w-full">
      <div className="mx-auto w-full max-w-[1440px] px-4 md:px-8">

        <div className="flex flex-col items-center justify-center mb-10 md:mb-14">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-[0.1em] text-foreground font-heading">
            What Our Customers Say
          </h2>
          <div className="w-16 h-[2px] bg-accent mt-4 rounded-full" />
        </div>

        <div className="relative group">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4 md:-ml-6">
              {reviews.map((review) => (
                <div
                  key={review._id}
                  className="flex-[0_0_85%] sm:flex-[0_0_50%] md:flex-[0_0_33.33%] lg:flex-[0_0_25%] pl-4 md:pl-6 min-w-0"
                >
                  <div className="h-full bg-secondary/10 border border-border/50 rounded-lg p-6 md:p-8 flex flex-col relative transition-colors hover:border-accent/50">
                    <div className="absolute top-4 right-4 text-secondary-foreground/5 text-6xl font-serif leading-none">
                      &ldquo;
                    </div>

                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6 flex-grow z-10 font-bangla line-clamp-4">
                      "{review.review}"
                    </p>

                    <div className="flex gap-1 text-accent mb-6 z-10">
                      {[...Array(5)].map((_, i) => (
                        <IoStar key={i} className={i < review.rating ? "fill-accent" : "text-gray-300"} />
                      ))}
                    </div>

                    <div className="flex items-center gap-4 mt-auto z-10">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border bg-primary/10 flex items-center justify-center">
                        {review.image ? (
                          <Image src={review.image} alt={review.name} fill className="object-cover" sizes="48px" />
                        ) : (
                          <span className="text-primary font-bold text-lg">{review.name.charAt(0)}</span>
                        )}
                      </div>
                      <div>
                        <h4 className="text-sm md:text-base font-bold text-foreground font-heading">
                          {review.name}
                        </h4>
                        <p className="text-xs md:text-sm text-muted-foreground">
                          {review.profession}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Arrows */}
          <button
            onClick={scrollPrev}
            className="hidden md:flex absolute -left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-background border border-border shadow-md text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <IoChevronBack className="w-6 h-6" />
          </button>
          <button
            onClick={scrollNext}
            className="hidden md:flex absolute -right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-background border border-border shadow-md text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <IoChevronForward className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}