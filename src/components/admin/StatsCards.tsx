"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ShoppingBag, Package, Users } from "lucide-react";
import { AdminStats } from "@/lib/api/adminApi";

export default function StatsCards({ stats }: { stats: AdminStats }) {
  const cards = [
    {
      title: "Total Revenue",
      value: `৳ ${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      description: "শুধুমাত্র ডেলিভারি হওয়া অর্ডার থেকে",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: ShoppingBag,
      description: `${stats.pendingOrders} পেন্ডিং`,
    },
    {
      title: "Total Products",
      value: stats.totalProducts,
      icon: Package,
      description: `${stats.totalCategories} ক্যাটাগরি`,
    },
    {
      title: "Total Customers",
      value: stats.totalCustomers,
      icon: Users,
      description: "অনন্য মোবাইল নম্বর",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, index) => (
        <Card key={index} className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <card.icon className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{card.value}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {card.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}