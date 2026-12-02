"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "Jubba", href: "/products?category=jubba" },
  { name: "Panjabi", href: "/products?category=panjabi" },
  { name: "Borkha", href: "/products?category=borkha" },
  { name: "T-Shirt", href: "/products?category=t-shirt" },
  { name: "Pant", href: "/products?category=pant" },
  { name: "Trouser", href: "/products?category=trouser" },
  { name: "Abaya", href: "/products?category=abaya" },
  { name: "Cap", href: "/products?category=cap" },
];

export default function NavMenu() {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex justify-center items-center gap-8 lg:gap-12 py-4 bg-background border-b border-border/40">
      {navLinks.map((link) => {
        // চেক করা হচ্ছে কোন লিংকে ইউজার আছে
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.name}
            href={link.href}
            className={cn(
              "text-[13px] font-normal tracking-[0.02em] transition-colors duration-200 py-1 relative",
              isActive ? "text-primary" : "text-muted-foreground hover:text-primary"
            )}
          >
            {link.name}
            
            {/* একটি সরু এবং ক্লিন আন্ডারলাইন (শুধুমাত্র হোভার ও একটিভে দেখাবে) */}
            <span
              className={cn(
                "absolute bottom-0 left-0 h-[1px] bg-primary transition-all duration-300",
                isActive ? "w-full" : "w-0 hover:w-full"
              )}
            />
          </Link>
        );
      })}
    </div>
  );
}