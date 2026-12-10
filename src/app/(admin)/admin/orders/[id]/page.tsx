"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getOrderById, updateOrderStatus, sendOrderToSteadfast, Order } from "@/lib/api/adminApi";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, ArrowLeft, Package, Truck, CheckCircle, XCircle, Phone, MapPin, CreditCard } from "lucide-react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const statusColors: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  pending: "secondary",
  confirmed: "default",
  processing: "outline",
  shipped: "default",
  delivered: "default",
  cancelled: "destructive",
};

export default function AdminOrderDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const loadOrder = async () => {
    try {
      setLoading(true);
      const data = await getOrderById(id);
      setOrder(data);
    } catch (error: any) {
      toast.error(error.message || "অর্ডার লোড করতে সমস্যা হয়েছে");
      router.push("/admin/orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) loadOrder();
  }, [id]);

  // ✅ handleStatusUpdate ফাংশনটি এভাবে আপডেট করুন
  const handleStatusUpdate = async (newStatus: string | null) => {
    if (!newStatus) return; // null হলে কিছু করবে না
    try {
      setIsUpdating(true);
      await updateOrderStatus(id, { orderStatus: newStatus });
      toast.success("অর্ডার স্ট্যাটাস আপডেট হয়েছে");
      loadOrder();
    } catch (error: any) {
      toast.error(error.message || "স্ট্যাটাস আপডেট করা যায়নি");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleSendSteadfast = async () => {
    try {
      setIsSending(true);
      await sendOrderToSteadfast(id);
      toast.success("Steadfast-এ অর্ডার পাঠানো হয়েছে");
      loadOrder(); // রিফ্রেশ
    } catch (error: any) {
      toast.error(error.message || "Steadfast-এ পাঠানো যায়নি");
    } finally {
      setIsSending(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <Link href="/admin/orders" className="text-sm text-muted-foreground flex items-center gap-1 hover:text-primary mb-2">
            <ArrowLeft className="w-4 h-4" /> Back to Orders
          </Link>
          <h1 className="text-2xl font-bold font-heading flex items-center gap-3">
            Order #{order.orderNumber}
            <Badge variant={statusColors[order.orderStatus] || "default"} className="capitalize text-sm">
              {order.orderStatus}
            </Badge>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {new Date(order.createdAt).toLocaleString("bn-BD")}
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <Select value={order.orderStatus} onValueChange={handleStatusUpdate} disabled={isUpdating}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Update Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>

          {order.orderStatus === "confirmed" && !order.steadfast?.consignmentId && (
            <Button onClick={handleSendSteadfast} disabled={isSending} className="gap-2">
              {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Truck className="w-4 h-4" />}
              Send to Steadfast
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side - Order Items & Customer */}
        <div className="lg:col-span-2 space-y-6">

          {/* Items */}
          <div className="bg-background border border-border/50 rounded-xl p-6">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Package className="w-5 h-5" /> Order Items
            </h2>
            <div className="space-y-4">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex gap-4 border-b last:border-0 pb-4 last:pb-0">
                  <div className="relative w-16 h-20 rounded-md overflow-hidden bg-secondary/20 shrink-0">
                    <Image src={item.image || "/images/placeholder.jpg"} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    {item.variant && <p className="text-sm text-muted-foreground">Size: {item.variant.size}</p>}
                    <p className="text-sm mt-1">৳{item.price} × {item.qty}</p>
                  </div>
                  <div className="font-bold">৳{item.lineTotal}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Info */}
          <div className="bg-background border border-border/50 rounded-xl p-6">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5" /> Delivery Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Name</p>
                <p className="font-medium">{order.customer.name}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Phone</p>
                <p className="font-medium flex items-center gap-2"><Phone className="w-3 h-3" /> {order.customer.phone}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-muted-foreground">Email</p>
                <p className="font-medium">{order.customer.email || "N/A"}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-muted-foreground">Address</p>
                <p className="font-medium">
                  {order.customer.address.area}, {order.customer.address.district}, {order.customer.address.division}
                </p>
                <p className="text-muted-foreground">{order.customer.address.fullAddress}</p>
              </div>
              {order.adminNote && (
                <div className="md:col-span-2 bg-secondary/10 p-3 rounded-md">
                  <p className="text-muted-foreground text-xs">Customer Note:</p>
                  <p className="font-medium">{order.adminNote}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side - Payment & Summary */}
        <div className="space-y-6">
          {/* Payment Info */}
          <div className="bg-background border border-border/50 rounded-xl p-6">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5" /> Payment Info
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Method</span>
                <Badge variant="outline">{order.paymentMethod}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <Badge variant={order.paymentStatus === "paid" ? "default" : "secondary"}>
                  {order.paymentStatus}
                </Badge>
              </div>

              {/* Manual Payment Info */}
              {order.paymentMethod === "MANUAL" && order.paymentInfo && (
                <div className="bg-secondary/10 p-3 rounded-md mt-2 space-y-2">
                  <p className="font-semibold text-xs">Transaction Info:</p>
                  <p><span className="text-muted-foreground">TrxID:</span> {order.paymentInfo.transactionId}</p>
                  <p><span className="text-muted-foreground">Last 4:</span> {order.paymentInfo.lastFourDigits}</p>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-background border border-border/50 rounded-xl p-6">
            <h2 className="text-lg font-bold mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>৳{order.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery Charge</span>
                <span>৳{order.deliveryCharge}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-৳{order.discount}</span>
                </div>
              )}
              <div className="border-t pt-2 mt-2 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-primary">৳{order.total}</span>
              </div>
            </div>
          </div>

          {/* Steadfast Info (if sent) */}
          {order.steadfast?.consignmentId && (
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5" /> Courier Info
              </h2>
              <div className="space-y-2 text-sm">
                <p><span className="text-muted-foreground">Consignment ID:</span> {order.steadfast.consignmentId}</p>
                <p><span className="text-muted-foreground">Tracking Code:</span> {order.steadfast.trackingCode}</p>
                <p><span className="text-muted-foreground">Sent At:</span> {new Date(order.steadfast.sentAt!).toLocaleString("bn-BD")}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}