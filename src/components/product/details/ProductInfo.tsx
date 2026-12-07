"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Minus, Plus, Ruler } from "lucide-react";
import { Product } from "@/types/product";
import { useRouter } from "next/navigation";
import { TbTruckDelivery, TbTruckReturn } from "react-icons/tb";
import { toast } from "sonner"; // ✅ টোস্ট ইমপোর্ট
import { useCartStore } from "@/store/cartStore"; // ✅ কার্ট স্টোর ইমপোর্ট

export default function ProductInfo({ product }: { product: Product }) {
  const router = useRouter();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);

  // ✅ Zustand স্টোর থেকে addItem ফাংশন আনা হলো
  const addItem = useCartStore((state) => state.addItem);

  const hasVariants = product.variants && product.variants.length > 0;
  const selectedVariant = hasVariants
    ? product.variants.find((v) => v.size === selectedSize)
    : null;

  const currentStock = selectedVariant ? selectedVariant.stock : product.stock;
  const isOutOfStock = currentStock === 0;

  const hasDiscount = product.oldPrice && product.oldPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.oldPrice! - product.price) / product.oldPrice!) * 100)
    : 0;

  const handleAddToCart = () => {
    if (hasVariants && !selectedSize) {
      toast.error("অনুগ্রহ করে সাইজ নির্বাচন করুন!");
      return;
    }

    // ✅ কার্টে যোগ করার আসল লজিক
    const result = addItem(product, qty, selectedSize);
    
    if (result.ok) {
      toast.success("প্রোডাক্ট কার্টে যোগ হয়েছে!");
    } else {
      toast.error(result.message || "কার্টে যোগ করা যায়নি");
    }
  };

  const handleBuyNow = () => {
    if (hasVariants && !selectedSize) {
      toast.error("অনুগ্রহ করে সাইজ নির্বাচন করুন!");
      return;
    }

    // ✅ কার্টে যোগ করে সরাসরি চেকআউটে নিয়ে যাওয়া
    const result = addItem(product, qty, selectedSize);
    if (result.ok) {
      router.push("/checkout");
    } else {
      toast.error(result.message || "সমস্যা হয়েছে");
    }
  };

  return (
    <div className="flex flex-col">
      {/* Title & Category */}
      <div className="mb-4">
        <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-2 capitalize">
          {product.category}
        </p>
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight font-heading">
          {product.name}
        </h1>
      </div>

      {/* Price */}
      <div className="flex items-end gap-3 mb-6">
        <span className="text-3xl font-bold text-primary">
          ৳ {product.price}
        </span>
        {hasDiscount && (
          <>
            <span className="text-lg text-muted-foreground line-through mb-1">
              ৳ {product.oldPrice}
            </span>
            <Badge variant="destructive" className="mb-1.5 rounded-sm">
              -{discountPercent}%
            </Badge>
          </>
        )}
      </div>

      {/* Size Selector */}
      {hasVariants && (
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-sm font-semibold">সাইজ নির্বাচন করুন</h3>
            <Dialog>
              <DialogTrigger className="text-xs text-primary flex items-center gap-1 hover:underline">
                <Ruler className="w-3 h-3" /> Size Chart
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Size Guide</DialogTitle>
                </DialogHeader>
                <div className="mt-4 text-sm text-muted-foreground">
                  {/* এখানে সাইজ চার্টের ছবি বা টেবিল বসবে */}
                  <p>Size chart details will go here...</p>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div className="flex flex-wrap gap-3">
            {product.variants.map((v) => {
              const isStockOut = v.stock === 0;
              return (
                <button
                  key={v.size}
                  disabled={isStockOut}
                  onClick={() => {
                    setSelectedSize(v.size);
                    setQty(1); // সাইজ চেঞ্জ হলে কোয়ান্টিটি ১ হবে
                  }}
                  className={`px-6 py-2 border rounded-md text-sm font-medium transition-all ${
                    isStockOut
                      ? "opacity-40 cursor-not-allowed line-through bg-secondary/50"
                      : selectedSize === v.size
                      ? "border-primary bg-primary text-white"
                      : "border-border hover:border-primary"
                  }`}
                >
                  {v.size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Stock Status */}
      <div className="mb-6">
        {isOutOfStock ? (
          <span className="text-sm font-semibold text-destructive">● স্টক আউট</span>
        ) : (
          <span className="text-sm font-semibold text-green-600">
            ● স্টকে আছে {selectedVariant ? `(${selectedVariant.stock}টি)` : ""}
          </span>
        )}
      </div>

      {/* Quantity */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold mb-3">পরিমাণ</h3>
        <div className="flex items-center border border-border/60 rounded-md w-fit">
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            disabled={qty <= 1 || isOutOfStock}
            className="p-3 hover:bg-secondary/50 disabled:opacity-50 transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="w-12 text-center font-medium">{qty}</span>
          <button
            onClick={() => setQty(Math.min(currentStock, qty + 1))}
            disabled={qty >= currentStock || isOutOfStock}
            className="p-3 hover:bg-secondary/50 disabled:opacity-50 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 mb-8">
        <Button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className="w-full h-12 text-base font-bold rounded-full"
          variant="outline"
        >
          Add to Cart
        </Button>
        <Button
          onClick={handleBuyNow}
          disabled={isOutOfStock}
          className="w-full h-12 text-base font-bold rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Buy Now
        </Button>
      </div>

      {/* Delivery & Return Trust Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="border border-border/50 rounded-lg p-4 bg-secondary/10 flex flex-col items-center text-center">
          <span className="text-2xl mb-2"><TbTruckDelivery /></span>
          <h4 className="text-sm font-bold">Fast Delivery</h4>
          <p className="text-xs text-muted-foreground mt-1">ঢাকার ভেতরে ১-২ দিন, বাইরে ৩-৪ দিন</p>
        </div>
        <div className="border border-border/50 rounded-lg p-4 bg-secondary/10 flex flex-col items-center text-center">
          <span className="text-2xl mb-2"><TbTruckReturn /></span>
          <h4 className="text-sm font-bold">7 Days Return</h4>
          <p className="text-xs text-muted-foreground mt-1">সহজ রিটার্ন ও এক্সচেঞ্জ পলিসি</p>
        </div>
      </div>
    </div>
  );
}