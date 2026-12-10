"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCcw, Home } from "lucide-react";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // এখানে আপনি চাইলে এরর লগিং সার্ভিসে (যেমন Sentry) এরর পাঠাতে পারেন
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-6">
        {/* Icon */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center bg-destructive/10 rounded-full">
          <AlertTriangle className="w-12 h-12 text-destructive" />
        </div>

        {/* Text */}
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground">
            হঠাৎ একটি সমস্যা হয়েছে!
          </h2>
          <p className="text-muted-foreground font-bangla text-sm md:text-base">
            দুঃখিত, আমরা একটি অপ্রত্যাশিত সমস্যার সম্মুখীন হয়েছি। অনুগ্রহ করে আবার চেষ্টা করুন।
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
          <Button onClick={() => reset()} className="w-full sm:w-auto h-11 rounded-full px-6 gap-2">
            <RefreshCcw className="w-4 h-4" /> আবার চেষ্টা করুন
          </Button>
          <Link href="/">
            <Button variant="outline" className="w-full sm:w-auto h-11 rounded-full px-6 gap-2">
              <Home className="w-4 h-4" /> হোমপেজে ফিরুন
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}