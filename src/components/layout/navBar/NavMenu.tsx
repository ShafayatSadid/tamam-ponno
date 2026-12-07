"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getCategories } from "@/lib/api/categoryApi";

// কাস্টম হুক (ডাইনামিক লিংক)
export function useNavLinks() {
  const [links, setLinks] = useState([{ name: "Home", href: "/" }]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCats() {
      try {
        const data = await getCategories();
        const dynamicLinks = [
          { name: "Home", href: "/" },
          ...data.map((cat) => ({
            name: cat.name,
            href: `/products?category=${cat.slug}`,
          })),
        ];
        setLinks(dynamicLinks);
      } catch (error) {
        console.error("Failed to load categories:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchCats();
  }, []);

  return { links, loading };
}

export default function NavMenu() {
  const { links, loading } = useNavLinks();

  return (
    <div className="hidden md:flex justify-center items-center gap-8 lg:gap-10 py-3.5 bg-background/95 backdrop-blur-md border-b border-border/40 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
      {loading ? (
        <div className="flex gap-8 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-4 w-16 bg-secondary/40 rounded-md" />
          ))}
        </div>
      ) : (
        links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="group text-sm capitalize tracking-wide transition-all duration-300 relative py-1 text-muted-foreground font-medium hover:text-primary"
          >
            {link.name}
            {/* শুধু হোভার করলে গোল্ডেন আন্ডারলাইন আসবে */}
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full" />
          </Link>
        ))
      )}
    </div>
  );
}