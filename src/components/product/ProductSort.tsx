"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ProductSort() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get("sort") || "newest";

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    params.delete("page"); // সর্টিং চেঞ্জ হলে পেজ ১-এ ফিরে যাবে
    router.push(`/products?${params.toString()}`);
  };

  return (
    <Select value={currentSort} onValueChange={handleSortChange}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="newest">নতুন আগে</SelectItem>
        <SelectItem value="price_asc">দাম: কম থেকে বেশি</SelectItem>
        <SelectItem value="price_desc">দাম: বেশি থেকে কম</SelectItem>
        <SelectItem value="popular">জনপ্রিয়তা</SelectItem>
      </SelectContent>
    </Select>
  );
}