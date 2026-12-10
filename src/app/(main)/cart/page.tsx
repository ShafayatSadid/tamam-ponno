"use client";

import { useCartStore } from "@/store/cartStore";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, ArrowRight, Loader2, ShoppingBag } from "lucide-react"; // ✅ ShoppingBag আইকন
import { useState } from "react";
import { toast } from "sonner";
import { validateCoupon } from "@/lib/api/adminApi";

export default function CartPage() {
  const { items, updateQty, removeItem } = useCartStore();
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [isApplying, setIsApplying] = useState(false);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error("কুপন কোড দিন");
      return;
    }

    try {
      setIsApplying(true);
      const res = await validateCoupon(couponCode, subtotal);
      setAppliedCoupon(res.coupon);
      toast.success(res.message);
    } catch (error: any) {
      setAppliedCoupon(null);
      toast.error(error.message || "কুপন সঠিক নয়");
    } finally {
      setIsApplying(false);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
    toast.success("কুপন সরানো হয়েছে");
  };

  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const finalTotal = subtotal - discountAmount;

  // ✅ নতুন এবং সুন্দর Empty State ডিজাইন
  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 md:py-24 min-h-[70vh] flex items-center justify-center">
        <div className="max-w-md w-full text-center space-y-6">
          {/* আইকন */}
          <div className="relative w-32 h-32 mx-auto">
            <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse" />
            <div className="relative flex items-center justify-center w-full h-full bg-background border border-border/50 rounded-full shadow-sm">
              <ShoppingBag className="w-14 h-14 text-muted-foreground/60" strokeWidth={1.5} />
            </div>
          </div>

          {/* টেক্সট */}
          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-bold font-heading text-foreground">
              আপনার কার্ট খালি
            </h1>
            <p className="text-muted-foreground font-bangla text-sm md:text-base">
              এখনো কোনো পণ্য যোগ করেননি। আমাদের নতুন কালেকশন থেকে আপনার পছন্দের পণ্য বেছে নিন।
            </p>
          </div>

          {/* বাটন */}
          <div className="pt-4">
            <Link href="/products">
              <Button className="h-12 px-8 rounded-full text-base font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg transition-all hover:scale-105 gap-2">
                কেনাকাটা শুরু করুন
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-8 py-10 min-h-[70vh]">
      <h1 className="text-3xl font-bold font-heading mb-8">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 space-y-4">
          {items.map((item) => (
            <div key={item.key} className="flex gap-4 bg-background border border-border/50 p-4 rounded-xl">
              <div className="relative w-24 h-28 rounded-md overflow-hidden bg-secondary/20 shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    {item.size && <p className="text-sm text-muted-foreground">Size: {item.size}</p>}
                    <p className="text-primary font-bold mt-1">৳{item.price}</p>
                  </div>
                  <button onClick={() => removeItem(item.key)} className="text-muted-foreground hover:text-destructive p-2">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-auto flex items-center gap-3">
                  <div className="flex items-center border rounded-md">
                    <button onClick={() => updateQty(item.key, item.qty - 1)} className="px-3 py-1 hover:bg-secondary">-</button>
                    <span className="px-3 font-medium">{item.qty}</span>
                    <button onClick={() => updateQty(item.key, item.qty + 1)} className="px-3 py-1 hover:bg-secondary">+</button>
                  </div>
                  <span className="font-bold ml-auto">৳{item.price * item.qty}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-[350px]">
          <div className="bg-secondary/10 border border-border/50 p-6 rounded-xl sticky top-24">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">৳{subtotal}</span>
              </div>
              
              {/* কুপন ডিসকাউন্ট দেখানো */}
              {appliedCoupon && (
                <div className="flex justify-between text-sm text-green-600">
                  <span className="flex items-center gap-1">
                    Discount ({appliedCoupon.code})
                    <button onClick={removeCoupon} className="text-xs text-destructive hover:underline">
                      (Remove)
                    </button>
                  </span>
                  <span className="font-medium">-৳{discountAmount}</span>
                </div>
              )}

              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery Charge</span>
                <span className="text-muted-foreground italic">চেকআউটে যুক্ত হবে</span>
              </div>
              
              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-primary">৳{finalTotal}</span>
              </div>
            </div>

            {/* Coupon Input */}
            <div className="mb-6">
              <label className="text-sm font-medium mb-2 block">Coupon Code</label>
              <div className="flex gap-2">
                <Input 
                  value={couponCode} 
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())} 
                  placeholder="Enter code" 
                  className="rounded-full uppercase"
                  disabled={!!appliedCoupon}
                />
                {appliedCoupon ? (
                   <Button onClick={removeCoupon} variant="outline" className="rounded-full border-destructive text-destructive hover:bg-destructive hover:text-white">
                     Remove
                   </Button>
                ) : (
                  <Button onClick={handleApplyCoupon} disabled={isApplying} variant="outline" className="rounded-full">
                    {isApplying ? <Loader2 className="w-4 h-4 animate-spin" /> : "Apply"}
                  </Button>
                )}
              </div>
            </div>

            <Link href="/checkout">
              <Button className="w-full h-12 rounded-full text-base font-bold gap-2">
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}