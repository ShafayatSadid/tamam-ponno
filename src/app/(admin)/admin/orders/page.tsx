"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAdminOrders, Order } from "@/lib/api/adminApi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Package, Eye } from "lucide-react";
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

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await getAdminOrders();
      // ✅ ডাটা অ্যারে কিনা নিশ্চিত করা
      setOrders(Array.isArray(data) ? data : []);
    } catch (error: any) {
      toast.error(error.message || "অর্ডার লোড করতে সমস্যা হয়েছে");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const filteredOrders = filterStatus === "all"
    ? orders
    : orders.filter((o) => o.orderStatus === filterStatus);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading">Orders</h1>
          <p className="text-sm text-muted-foreground mt-1">
            মোট {orders.length}টি অর্ডার
          </p>
        </div>

        {/* Filter */}
        <Select
          value={filterStatus}
          onValueChange={(val) => setFilterStatus(val || "all")}
        >

          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Orders</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="shipped">Shipped</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Empty State */}
      {filteredOrders.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[50vh] bg-secondary/10 rounded-xl border border-border/50">
          <Package className="w-12 h-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground font-medium">কোনো অর্ডার পাওয়া যায়নি।</p>
        </div>
      ) : (
        /* Orders List */
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order._id}
              className="bg-background border border-border/60 rounded-xl p-4 md:p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Order Info */}
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-lg">{order.orderNumber}</span>
                  <Badge variant={statusColors[order.orderStatus] || "default"} className="capitalize">
                    {order.orderStatus}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {order.paymentMethod === "COD" ? "COD" : "bKash/Nagad"}
                  </Badge>
                </div>
                <p className="text-sm font-medium">{order.customer.name}</p>
                <p className="text-xs text-muted-foreground">{order.customer.phone}</p>
                <p className="text-xs text-muted-foreground">
                  {order.customer.address.area}, {order.customer.address.district}
                </p>
              </div>

              {/* Order Total & Date */}
              <div className="flex md:flex-col items-center md:items-end gap-4 md:gap-1 w-full md:w-auto">
                <span className="text-xl font-bold text-primary">৳{order.total}</span>
                <span className="text-xs text-muted-foreground">
                  {new Date(order.createdAt).toLocaleDateString("bn-BD")}
                </span>
              </div>

              {/* Action Button */}
              <div className="w-full md:w-auto flex justify-end">
                <Link href={`/admin/orders/${order._id}`}>
                  <Button variant="outline" size="sm" className="gap-2 w-full md:w-auto">
                    <Eye className="w-4 h-4" />
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}