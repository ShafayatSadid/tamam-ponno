"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Package, ArrowRight, Home } from "lucide-react";
import { Suspense } from "react";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") || "N/A";

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 min-h-[70vh] flex items-center justify-center">
      <div className="max-w-lg w-full text-center space-y-8">
        
        {/* সাকসেস আইকন */}
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600">
          <CheckCircle2 className="w-14 h-14" />
        </div>

        {/* টেক্সট */}
        <div className="space-y-3">
          <h1 className="text-3xl font-bold font-heading text-foreground">
            অর্ডার সফল হয়েছে!
          </h1>
          <p className="text-muted-foreground font-bangla">
            ধন্যবাদ আপনার অর্ডারের জন্য। আমাদের একজন প্রতিনিধি শীঘ্রই আপনার সাথে যোগাযোগ করবেন।
          </p>
        </div>

        {/* অর্ডার নাম্বার কার্ড */}
        <div className="bg-secondary/10 border border-border/50 p-6 rounded-xl">
          <p className="text-sm text-muted-foreground mb-1">অর্ডার নাম্বার</p>
          <p className="text-2xl font-bold text-primary tracking-wider mb-4">{orderNumber}</p>
          
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Package className="w-4 h-4" />
            <span>স্ট্যাটাস: Pending</span>
          </div>
        </div>

        {/* অ্যাকশন বাটন */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
          <Link href={`/track-order?order=${orderNumber}`}>
            <Button variant="outline" className="w-full h-12 rounded-full text-base font-semibold gap-2">
              <Package className="w-5 h-5" />
              Track Order
            </Button>
          </Link>
          <Link href="/">
            <Button className="w-full h-12 rounded-full text-base font-semibold gap-2 bg-primary hover:bg-primary/90">
              <Home className="w-5 h-5" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Continue Shopping Text Link */}
        <Link href="/products" className="inline-flex items-center gap-2 text-sm text-primary hover:underline mt-6">
          আরও কেনাকাটা করুন <ArrowRight className="w-4 h-4" />
        </Link>

      </div>
    </div>
  );
}

// Suspense wrapper — কারণ useSearchParams প্রি-রেন্ডারিংয়ে সমস্যা করে
export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="h-[70vh] flex items-center justify-center">Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}