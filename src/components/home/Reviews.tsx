"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { IoChevronBack, IoChevronForward, IoStar } from "react-icons/io5";

// ডামি ডাটা (পরে API বা ম্যানুয়ালি অ্যাডমিন প্যানেল থেকে আসবে)
const reviews = [
  {
    id: 1,
    name: "Fariha Akter Tumpa",
    profession: "Entrepreneur",
    review: "এই অবিশ্বাসের জগতে আস্থাশীল একটি প্রতিষ্ঠান ঘরের বাজার। কাপড়ের কোয়ালিটি অসাধারণ, একদম ছবির মতোই পেয়েছি।",
    image: "/images/jubba.jpg", // কাস্টমারের ছবি
  },
  {
    id: 2,
    name: "Rafiul Islam",
    profession: "Banker",
    review: "পাঞ্জাবির ফিটিং এবং ফেব্রিক দুই-ই দারুণ। ঢাকার বাইরে ডেলিভারি পেয়েছি মাত্র ২ দিনে। ধন্যবাদ তামাম পণ্য!",
    image: "/images/jubba.jpg",
  },
  {
    id: 3,
    name: "Nusrat Jahan",
    profession: "University Student",
    review: "বোরখার ডিজাইন দেখতে যেমন প্রিমিয়াম, পরতেও তেমন আরামদায়ক। দামের তুলনায় কোয়ালিটি অনেক ভালো।",
    image: "/images/jubba.jpg",
  },
  {
    id: 4,
    name: "Imran Hossain",
    profession: "Software Engineer",
    review: "অর্ডার করার পর সাপোর্ট টিমের ব্যবহার খুব ভালো লেগেছে। প্রোডাক্ট হাতে পেয়ে সন্তুষ্ট।",
    image: "/images/jubba.jpg",
  },
  {
    id: 5,
    name: "Sadia Afrin",
    profession: "Teacher",
    review: "আমার বোনের জন্য জুব্বা নিয়েছিলাম। কাপড়টা খুবই সুন্দর এবং রঙ নষ্ট হয় না। আবারও কিনব ইনশাআল্লাহ।",
    image: "/images/jubba.jpg",
  },
];

export default function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      containScroll: "trimSnaps",
      loop: true, // লুপ করে ঘুরবে
    },
    [
      Autoplay({
        delay: 5000, // রিভিউ পড়ার জন্য ৫ সেকেন্ড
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

  return (
    <section className="py-16 md:py-24 bg-background w-full">
      <div className="mx-auto w-full max-w-[1440px] px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center mb-10 md:mb-14">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-[0.1em] text-foreground font-heading">
            Our Customers Say
          </h2>
          <div className="w-16 h-[2px] bg-accent mt-4 rounded-full" />
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4 md:-ml-6">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="flex-[0_0_85%] sm:flex-[0_0_50%] md:flex-[0_0_33.33%] lg:flex-[0_0_25%] pl-4 md:pl-6 min-w-0"
                >
                  <div className="h-full bg-secondary/10 border border-border/50 rounded-lg p-6 md:p-8 flex flex-col relative transition-colors hover:border-accent/50">
                    
                    {/* Quote Icon (Watermark) */}
                    <div className="absolute top-4 right-4 text-secondary-foreground/5 text-6xl font-serif leading-none">
                      &ldquo;
                    </div>

                    {/* Review Text */}
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6 flex-grow z-10 font-bangla line-clamp-4">
                      "{review.review}"
                    </p>

                    {/* Rating */}
                    <div className="flex gap-1 text-accent mb-6 z-10">
                      <IoStar /><IoStar /><IoStar /><IoStar /><IoStar />
                    </div>

                    {/* Customer Info */}
                    <div className="flex items-center gap-4 mt-auto z-10">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border">
                        <Image
                          src={review.image}
                          alt={review.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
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

          {/* Navigation Arrows (Desktop Only) */}
          <button
            onClick={scrollPrev}
            disabled={!prevBtnEnabled}
            className="hidden md:flex absolute -left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-background border border-border shadow-md text-foreground hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-0 disabled:cursor-not-allowed"
          >
            <IoChevronBack className="w-6 h-6" />
          </button>
          
          <button
            onClick={scrollNext}
            disabled={!nextBtnEnabled}
            className="hidden md:flex absolute -right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-background border border-border shadow-md text-foreground hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-0 disabled:cursor-not-allowed"
          >
            <IoChevronForward className="w-6 h-6" />
          </button>
        </div>

      </div>
    </section>
  );
}