"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { createOrder } from "@/lib/api/orderApi";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ লোকেশন স্টেট যোগ করা হলো
  const [location, setLocation] = useState({ division: "", district: "" });

  useEffect(() => {
    if (items.length === 0) router.replace("/cart");
  }, [items.length, router]);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  
  // ✅ ডেলিভারি চার্জ ডাইনামিক করা হলো
    // ✅ ডেলিভারি চার্জ শুধু জেলা (District) অনুযায়ী হবে
  const calculateDeliveryCharge = () => {
    if (!location.district) return 150; // ডিফল্ট
    
    // ✅ যদি ডিস্ট্রিক্ট "Dhaka" বা "ঢাকা" হয়, তবেই ১০০ টাকা, নয়তো ১৫০ টাকা
    const isDhakaDistrict = 
      location.district.toLowerCase() === "dhaka" || 
      location.district.toLowerCase() === "ঢাকা";
      
    return isDhakaDistrict ? 100 : 150;
  };

  const deliveryCharge = calculateDeliveryCharge();

  const handleSubmit = async (formData: any) => {
    try {
      setIsSubmitting(true);
      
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
      clearCart();
      router.push(`/order-success?order=${res.orderNumber}`);
      
    } catch (error: any) {
      toast.error(error.message || "অর্ডার করতে সমস্যা হয়েছে");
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