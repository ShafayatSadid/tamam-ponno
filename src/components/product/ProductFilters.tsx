// src/components/product/ProductFilters.tsx
"use client";

import { useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { SlidersHorizontal, X } from "lucide-react";

const categories = [
  { slug: "", name: "সব" },
  { slug: "jubba", name: "জুব্বা" },
  { slug: "panjabi", name: "পাঞ্জাবি" },
  { slug: "borkha", name: "বোরখা" },
  { slug: "t-shirt", name: "টি-শার্ট" },
  { slug: "abaya", name: "আবায়া" },
  { slug: "pant", name: "প্যান্ট" },
];

export default function ProductFilters({ isMobile = false }: { isMobile?: boolean }) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") || "";
  const currentMin = searchParams.get("minPrice") || "";
  const currentMax = searchParams.get("maxPrice") || "";

  const pushParams = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([k, v]) => {
      if (v === undefined || v === null || v === "") {
        params.delete(k);
      } else {
        params.set(k, String(v));
      }
    });
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleCategory = (slug: string) => {
    pushParams({ category: slug });
  };

  const handlePriceApply = () => {
    pushParams({
      minPrice: minPrice.trim(),
      maxPrice: maxPrice.trim(),
    });
    setSheetOpen(false);
  };

  const handleReset = () => {
    setMinPrice("");
    setMaxPrice("");
    const params = new URLSearchParams();
    if (searchParams.get("search")) {
      params.set("search", searchParams.get("search") as string);
    }
    router.push(`${pathname}${params.toString() ? "?" + params.toString() : ""}`);
    setSheetOpen(false);
  };

  const FilterContent = (
    <div className="space-y-6">
      {/* Category Filter */}
      <div>
        <h3 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wide">
          ক্যাটাগরি
        </h3>
        <ul className="space-y-1">
          {categories.map((c) => (
            <li key={c.slug || "all"}>
              <button
                onClick={() => handleCategory(c.slug)}
                className={`w-full text-left text-sm py-1.5 px-3 rounded-lg transition ${
                  currentCategory === c.slug
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-foreground hover:bg-secondary/50"
                }`}
              >
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price Filter */}
      <div>
        <h3 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wide">
          দাম
        </h3>
        <div className="flex items-center gap-2 mb-3">
          <Input
            type="number"
            placeholder="সর্বনিম্ন"
            value={minPrice || currentMin}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full text-sm"
          />
          <span className="text-muted-foreground text-xs">—</span>
          <Input
            type="number"
            placeholder="সর্বোচ্চ"
            value={maxPrice || currentMax}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full text-sm"
          />
        </div>
        <Button
          onClick={handlePriceApply}
          className="w-full rounded-full text-sm font-semibold"
        >
          দাম প্রয়োগ করুন
        </Button>
      </div>

      {/* Reset Button */}
      <div className="pt-2 border-t border-border/40">
        <button
          onClick={handleReset}
          className="w-full text-center text-xs text-muted-foreground hover:text-destructive transition py-2"
        >
          সব ফিল্টার রিসেট করুন
        </button>
      </div>
    </div>
  );

    if (isMobile) {
    return (
      <>
        <button
          onClick={() => setSheetOpen(true)}
          className="inline-flex items-center justify-center gap-2 border border-border rounded-full px-4 py-2 text-sm text-foreground hover:bg-secondary/80 transition w-fit"
        >
          <SlidersHorizontal className="w-4 h-4" />
          ফিল্টার
          {(currentCategory || currentMin || currentMax) && (
            <span className="w-2 h-2 rounded-full bg-primary" />
          )}
        </button>

        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          {/* ✅ showCloseButton={false} দিয়ে ডিফল্ট ক্রস বাটন বন্ধ করা হলো */}
          <SheetContent side="left" className="w-[300px] sm:w-[350px] p-0" showCloseButton={false}>
            <SheetHeader className="flex flex-row items-center justify-between p-6 border-b border-border/40">
              <SheetTitle>ফিল্টার</SheetTitle>
              <button 
                onClick={() => setSheetOpen(false)} 
                className="p-2 rounded-full hover:bg-secondary/80 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </SheetHeader>
            
            {/* ✅ padding বাড়ানো হলো */}
            <div className="p-6 overflow-y-auto max-h-[calc(100vh-100px)]">
              {FilterContent}
            </div>
          </SheetContent>
        </Sheet>
      </>
    );
  }

  return (
    // width কমানোর জন্য max-w-[260px] দেওয়া হলো
    <aside className="sticky top-24 w-full max-w-[260px] bg-background border border-border/40 p-5 rounded-xl">
      {FilterContent}
    </aside>
  );
}