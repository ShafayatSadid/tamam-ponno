"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { createOrder } from "@/lib/api/orderApi";

interface CheckoutPayload {
  customer: {
    name: string;
    phone: string;
    email: string | null;
    address: {
      division: string;
      district: string;
      area: string;
      fullAddress: string;
    };
  };
  paymentMethod: string;
  paymentInfo: { transactionId: string; lastFourDigits: string } | null;
  note: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [location, setLocation] = useState({ division: "", district: "" });
  
  // ✅ একটি রেফ ব্যবহার করা হলো, যাতে স্টেট আপডেটের আগেই রিডাইরেক্ট ব্লক করা যায়
  const isOrdering = useRef(false);

  useEffect(() => {
    // ✅ যদি অর্ডার প্রসেস না হয়, এবং কার্ট খালি থাকে, তবেই কার্টে পাঠাবে
    if (items.length === 0 && !isOrdering.current) {
      router.replace("/cart");
    }
  }, [items.length, router]);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  
  const calculateDeliveryCharge = () => {
    if (!location.district) return 150;
    const isDhakaDistrict = 
      location.district.toLowerCase() === "dhaka" || 
      location.district.toLowerCase() === "ঢাকা";
    return isDhakaDistrict ? 100 : 150;
  };

  const deliveryCharge = calculateDeliveryCharge();

  const handleSubmit = async (formData: CheckoutPayload) => {
    if (
      !formData.customer.name || 
      !formData.customer.phone || 
      !formData.customer.address.division || 
      !formData.customer.address.district || 
      !formData.customer.address.fullAddress
    ) {
      toast.error("অনুগ্রহ করে সব প্রয়োজনীয় তথ্য পূরণ করুন!");
      return;
    }

    try {
      setIsSubmitting(true);
      isOrdering.current = true; // ✅ রেফ true করা হলো, যাতে useEffect কার্টে না পাঠায়
      
      const payload = {
        ...formData,
        items: items.map((i) => ({
          slug: i.slug,
          size: i.size,
          qty: i.qty,
        })),
      };

      const res = await createOrder(payload);
      
      toast.success("অর্ডার সফলভাবে জমা হয়েছে!");
      
      // ✅ কার্ট ক্লিয়ার করার আগেই রিডাইরেক্ট
      router.push(`/order-success?order=${res.orderNumber}`);
      clearCart();
      
    } catch (error: unknown) {
      isOrdering.current = false; // ✅ এরর হলে রেফ false করা হলো
      const message = error instanceof Error ? error.message : "অর্ডার করতে সমস্যা হয়েছে";
      toast.error(message);
      console.error("Order error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-8 py-10 min-h-screen">
      <h1 className="text-3xl font-bold font-heading mb-8">Checkout</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          <CheckoutForm 
            onSubmit={handleSubmit} 
            submitting={isSubmitting} 
            onLocationChange={(division, district) => setLocation({ division, district })}
          />
        </div>

        <div className="w-full lg:w-[350px]">
          <div className="bg-secondary/10 border border-border/50 p-6 rounded-xl sticky top-24">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div key={item.key} className="flex justify-between text-sm">
                  <span className="line-clamp-1 flex-1">{item.name} (x{item.qty})</span>
                  <span className="font-medium ml-2">৳{item.price * item.qty}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t pt-4 mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>৳{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery Charge</span>
                <span>৳{deliveryCharge}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>Total</span>
                <span className="text-primary">৳{subtotal + deliveryCharge}</span>
              </div>
            </div>

            <Button 
              type="submit" 
              form="checkout-form" 
              disabled={isSubmitting} 
              className="w-full h-12 rounded-full text-base font-bold"
            >
              {isSubmitting ? "Processing..." : "Place Order"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}