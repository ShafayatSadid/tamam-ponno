"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProductSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const [query, setQuery] = useState(initialSearch);

  // URL পরিবর্তন হলে ইনপুট আপডেট হবে
  useEffect(() => {
    setQuery(initialSearch);
  }, [initialSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (query.trim()) {
      params.set("search", query.trim());
    } else {
      params.delete("search");
    }
    params.delete("page");
    router.push(`/products?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-md">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
        className="w-full pl-11 pr-24 h-10 bg-background border-border/60 hover:border-border focus-visible:ring-1 focus-visible:ring-accent rounded-full text-sm transition-all"
      />
      <Button 
        type="submit" 
        size="sm" 
        className="absolute right-1 top-1/2 -translate-y-1/2 h-8 rounded-full px-4 text-xs font-semibold"
      >
        Search
      </Button>
    </form>
  );
}