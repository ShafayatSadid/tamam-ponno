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
    <div className="hidden md:flex justify-center items-center space-x-8 py-3 bg-background border-b border-border/40 shadow-sm">
      {navLinks.map((link) => {
        // চেক করা হচ্ছে কোন লিংকে ইউজার আছে
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.name}
            href={link.href}
            className={cn(
              "text-sm font-medium tracking-wide transition-all duration-300 hover:text-primary relative py-1",
              isActive ? "text-primary" : "text-muted-foreground"
            )}
          >
            {link.name}
            
          </Link>
        );
      })}
    </div>
  );
}