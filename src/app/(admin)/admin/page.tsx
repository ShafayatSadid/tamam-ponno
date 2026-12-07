"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { getAdminStats, AdminStats } from "@/lib/api/adminApi";
import StatsCards from "@/components/admin/StatsCards";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Loader2 } from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

    useEffect(() => {
    async function fetchStats() {
      try {
        // ১. সেশন চেক
        const { data: session } = await authClient.getSession();
        if (!session) {
          router.push("/login");
          return;
        }

        // ২. সরাসরি ডাটা ফেচ (টোকেন অটোমেটিক যাবে)
        const data = await getAdminStats();
        setStats(data);
      } catch (err: any) {
        setError(err.message || "ডাটা লোড করতে সমস্যা হয়েছে");
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, [router]);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <p className="text-destructive font-medium">{error || "Failed to load stats"}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold font-heading">Dashboard Overview</h1>
      </div>

      {/* Stats Cards */}
      <StatsCards stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <Card className="lg:col-span-2 border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            {stats.recentOrders.length === 0 ? (
              <p className="text-sm text-muted-foreground">No recent orders found.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-muted-foreground uppercase bg-secondary/20">
                    <tr>
                      <th className="px-4 py-3 rounded-tl-md">Order #</th>
                      <th className="px-4 py-3">Customer</th>
                      <th className="px-4 py-3">Total</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 rounded-tr-md">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentOrders.map((order) => (
                      <tr key={order._id} className="border-b border-border/40 last:border-0">
                        <td className="px-4 py-3 font-medium">{order.orderNumber}</td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col">
                            <span>{order.customer.name}</span>
                            <span className="text-xs text-muted-foreground">{order.customer.phone}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">৳ {order.total}</td>
                        <td className="px-4 py-3">
                          <Badge variant={order.orderStatus === "pending" ? "secondary" : "default"} className="capitalize">
                            {order.orderStatus}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Link href={`/admin/orders/${order._id}`} className="text-primary hover:underline text-xs font-semibold">
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Low Stock Alert */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-destructive" />
            <CardTitle className="text-destructive">Low Stock Alert</CardTitle>
          </CardHeader>
          <CardContent>
            {stats.lowStockProducts.length === 0 ? (
              <p className="text-sm text-muted-foreground">All products are sufficiently stocked.</p>
            ) : (
              <ul className="space-y-4">
                {stats.lowStockProducts.map((product) => (
                  <li key={product._id} className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-md bg-secondary/30 overflow-hidden relative">
                        {product.images && product.images[0] ? (
                           // eslint-disable-next-line @next/next/no-img-element
                           <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                        ) : null}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium line-clamp-1">{product.name}</span>
                        <span className="text-xs text-muted-foreground">{product.stock}টি বাকি</span>
                      </div>
                    </div>
                    <Link href={`/admin/products/edit/${product._id}`} className="text-xs text-primary font-semibold hover:underline">
                      Edit
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}