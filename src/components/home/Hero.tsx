// components/home/Hero.tsx
"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

type Slide = {
    id: number;
    tag: string;
    title: string;
    subtitle: string;
    cta: { label: string; href: string };
    image: string;
    imageAlt: string;
};

const heroSlides: Slide[] = [
    {
        id: 1,
        tag: "নতুন কালেকশন",
        title: "ঐতিহ্যের ছোঁয়ায় আধুনিক ফ্যাশন",
        subtitle: "প্রিমিয়াম কোয়ালিটির জুব্বা, পাঞ্জাবি ও বোরখা। সারা দেশে ক্যাশ অন ডেলিভারি।",
        cta: { label: "জুব্বা দেখুন", href: "/products?category=jubba" },
        image: "/images/jubba.jpg",
        imageAlt: "Premium Jubba Collection",
    },
    {
        id: 2,
        tag: "মিনিমাল বোরখা",
        title: "শালীনতা ও আধুনিকতার নিখুঁত মেলবন্ধন",
        subtitle: "আরামদায়ক ফেব্রিক ও এক্সক্লুসিভ ডিজাইনের বোরখা, যা আপনার ব্যক্তিত্বকে করে তুলবে অনন্য।",
        cta: { label: "বোরখা দেখুন", href: "/products?category=borkha" },
        image: "/images/borkha.jpg",
        imageAlt: "Elegant Borkha Collection",
    },
    {
        id: 3,
        tag: "প্রিমিয়াম পাঞ্জাবি",
        title: "আভিজাত্যের ছোঁয়ায় নতুন পাঞ্জাবি ২০২৬",
        subtitle: "দীর্ঘস্থায়ী ফেব্রিক আর নিখুঁত ফিটিং—প্রতিটি পাঞ্জাবি তৈরি আপনার বিশেষ দিনের জন্য।",
        cta: { label: "পাঞ্জাবি দেখুন", href: "/products?category=panjabi" },
        image: "/images/panjabi.jpg",
        imageAlt: "New Panjabi Collection",
    },
];

const Hero = () => {
    const [emblaRef, emblaApi] = useEmblaCarousel(
        { loop: true, align: "start" },
        [
            Autoplay({
                delay: 6000,
                stopOnInteraction: false,
                stopOnMouseEnter: true,
            }),
        ]
    );

    const [selectedIndex, setSelectedIndex] = useState<number>(0);
    const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

    const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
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
        setScrollSnaps(emblaApi.scrollSnapList());
        emblaApi.on("select", onSelect);
        emblaApi.on("reInit", onSelect);
        return () => {
            emblaApi.off("select", onSelect);
            emblaApi.off("reInit", onSelect);
        };
    }, [emblaApi, onSelect]);

    return (
        <section className="relative w-full">
            <div className="overflow-hidden w-full" ref={emblaRef}>
                <div className="flex w-full">
                    {heroSlides.map((slide) => (
                        <div
                            key={slide.id}
                            className="relative flex-[0_0_100%] min-w-0"
                        >
                            <div className="relative h-[440px] sm:h-[480px] md:h-[600px] lg:h-[680px] overflow-hidden w-full">
                                
                                {/* Background Image */}
                                <Image
                                    src={slide.image}
                                    alt={slide.imageAlt}
                                    fill
                                    priority={slide.id === 1}
                                    sizes="100vw"
                                    className="object-cover"
                                />

                                {/* Dark Overlay — stronger on mobile */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/20 md:bg-gradient-to-r md:from-black/85 md:via-black/55 md:to-transparent" />

                                {/* Subtle Bengali motif circles — desktop only */}
                                <div className="hidden md:block absolute inset-0 opacity-[0.05] pointer-events-none">
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-white" />
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-white" />
                                </div>

                                {/* Content */}
                                <div className="relative h-full max-w-7xl mx-auto px-5 md:px-10 pt-10 pb-16 md:py-24 flex flex-col justify-end md:justify-center text-center md:text-left">
                                    <div className="max-w-xl">
                                        {/* Tag */}
                                        <span className="inline-block font-accent text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.25em] uppercase text-accent mb-3 md:mb-5 border-b border-current pb-1">
                                            {slide.tag}
                                        </span>

                                        {/* Title */}
                                        <h1 className="font-heading text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.25] md:leading-[1.15] tracking-tight mb-3 md:mb-6 drop-shadow-lg">
                                            {slide.title}
                                        </h1>

                                        {/* Subtitle */}
                                        <p className="font-body text-[13px] sm:text-sm md:text-base text-white/85 leading-relaxed max-w-lg mb-5 md:mb-9 line-clamp-2 md:line-clamp-none">
                                            {slide.subtitle}
                                        </p>

                                        {/* CTA */}
                                        <Link href={slide.cta.href}>
                                            <Button
                                                className="bg-accent hover:bg-accent/90 text-accent-foreground font-heading font-bold text-sm md:text-base px-5 md:px-7 py-2.5 md:py-3 h-auto rounded-full shadow-lg transition-all duration-200 hover:scale-[1.03]"
                                            >
                                                {slide.cta.label}
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Arrows — Desktop only */}
            <button
                onClick={scrollPrev}
                aria-label="Previous slide"
                className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white transition"
            >
                <IoChevronBack className="w-5 h-5" />
            </button>
            <button
                onClick={scrollNext}
                aria-label="Next slide"
                className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white transition"
            >
                <IoChevronForward className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-5 md:bottom-7 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
                {scrollSnaps.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => scrollTo(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        className={`rounded-full transition-all duration-300 ${
                            index === selectedIndex
                                ? "w-8 h-2 bg-accent"
                                : "w-2 h-2 bg-white/40 hover:bg-white/70"
                        }`}
                    />
                ))}
            </div>
        </section>
    );
};

export default Hero;