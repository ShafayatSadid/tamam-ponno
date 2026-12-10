"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { trackOrder } from "@/lib/api/orderApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Loader2, Search, Package, Truck, CheckCircle2, XCircle, Clock } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";

interface OrderData {
  orderNumber: string;
  orderStatus: string;
  paymentMethod: string;
  paymentStatus: string;
  paymentInfo: { transactionId: string; lastFourDigits: string } | null;
  total: number;
  deliveryCharge: number;
  subtotal: number;
  customer: { name: string; phone: string };
  items: Array<{
    name: string;
    image: string;
    qty: number;
    price: number;
    lineTotal: number;
    variant: { size: string } | null;
  }>;
  steadfast: {
    consignmentId: string | null;
    trackingCode: string | null;
    sentAt: string | null;
  };
  createdAt: string;
}

const statusIcons: Record<string, React.ReactNode> = {
  pending: <Clock className="w-4 h-4" />,
  confirmed: <CheckCircle2 className="w-4 h-4" />,
  shipped: <Truck className="w-4 h-4" />,
  delivered: <CheckCircle2 className="w-4 h-4" />,
  cancelled: <XCircle className="w-4 h-4" />,
};

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
  confirmed: "bg-blue-100 text-blue-700 border-blue-200",
  shipped: "bg-purple-100 text-purple-700 border-purple-200",
  delivered: "bg-green-100 text-green-700 border-green-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialOrder = searchParams.get("order") || "";

  const [orderNumber, setOrderNumber] = useState(initialOrder);
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderNumber.trim()) {
      toast.error("অর্ডার নাম্বার দিন");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await trackOrder(orderNumber.trim().toUpperCase());
      setOrder(data);
    } catch (err: any) {
      setOrder(null);
      setError(err.message || "অর্ডার পাওয়া যায়নি");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl min-h-[70vh]">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold font-heading mb-2">Track Your Order</h1>
        <p className="text-muted-foreground font-bangla">আপনার অর্ডার নাম্বার দিয়ে অর্ডারটি ট্র্যাক করুন</p>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleTrack} className="flex gap-2 mb-10">
        <Input
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          placeholder="যেমন: TP-1001"
          className="flex-1 h-12 rounded-full uppercase"
        />
        <Button type="submit" disabled={loading} className="h-12 rounded-full px-6">
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Search className="w-4 h-4 mr-2" /> Track</>}
        </Button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="text-center p-6 bg-destructive/10 text-destructive rounded-xl border border-destructive/20">
          <p className="font-medium">{error}</p>
        </div>
      )}

      {/* Order Details */}
      {order && (
        <div className="bg-background border border-border/50 rounded-xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-border/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-secondary/5">
            <div>
              <p className="text-sm text-muted-foreground">Order Number</p>
              <h2 className="text-xl font-bold">{order.orderNumber}</h2>
              <p className="text-xs text-muted-foreground mt-1">
                {new Date(order.createdAt).toLocaleDateString("bn-BD")}
              </p>
            </div>
            <div className={`px-4 py-1.5 rounded-full border text-sm font-semibold flex items-center gap-2 capitalize ${statusColors[order.orderStatus] || "bg-gray-100 text-gray-700"}`}>
              {statusIcons[order.orderStatus]}
              {order.orderStatus}
            </div>
          </div>

          {/* Customer Info */}
          <div className="p-6 border-b border-border/50">
            <h3 className="font-semibold mb-2">Customer Info</h3>
            <p className="text-sm">{order.customer.name} - {order.customer.phone}</p>
          </div>

          {/* Items */}
          <div className="p-6 border-b border-border/50">
            <h3 className="font-semibold mb-4">Items</h3>
            <div className="space-y-4">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="relative w-16 h-20 rounded-md overflow-hidden bg-secondary/20 shrink-0">
                    <Image src={item.image || "/images/placeholder.jpg"} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    {item.variant && <p className="text-sm text-muted-foreground">Size: {item.variant.size}</p>}
                    <p className="text-sm mt-1">৳{item.price} × {item.qty}</p>
                  </div>
                  <div className="font-bold">৳{item.lineTotal}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="p-6 border-b border-border/50">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>৳{order.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery Charge</span>
                <span>৳{order.deliveryCharge}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>Total</span>
                <span className="text-primary">৳{order.total}</span>
              </div>
            </div>
          </div>

          {/* Steadfast Info (if sent) */}
          {order.steadfast?.consignmentId && (
            <div className="p-6 bg-primary/5">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <Truck className="w-5 h-5" /> Courier Tracking
              </h3>
              <p className="text-sm">Tracking Code: <span className="font-bold">{order.steadfast.trackingCode}</span></p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Suspense wrapper — কারণ useSearchParams প্রি-রেন্ডারিংয়ে সমস্যা করে
export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="h-[70vh] flex items-center justify-center">Loading...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}