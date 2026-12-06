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
    <div className="hidden md:flex justify-center items-center gap-10 lg:gap-12 py-3.5 bg-background/95 backdrop-blur-md border-b border-border/40 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
      {navLinks.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.name}
            href={link.href}
            className={cn(
              "group text-sm capitalize tracking-wide transition-all duration-300 relative py-1",
              isActive ? "text-primary font-semibold" : "text-muted-foreground font-medium hover:text-primary"
            )}
          >
            {link.name}
            
            {/* Hover Effect Underline */}
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full" />

            {/* Active State Indicator */}
            {isActive && (
              <>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent rounded-full" />
                <span className="absolute -bottom-0.5 left-0 w-full h-[1px] bg-primary/20 rounded-full" />
              </>
            )}
          </Link>
        );
      })}
    </div>
  );
}