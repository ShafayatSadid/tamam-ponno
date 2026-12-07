"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Tags,
  TicketPercent,
  Star,
  LogOut,
  Store,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const sidebarLinks = [
  { name: "Overview", href: "/admin", icon: LayoutDashboard },
  { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Categories", href: "/admin/categories", icon: Tags },
  { name: "Coupons", href: "/admin/coupons", icon: TicketPercent },
  { name: "Reviews", href: "/admin/reviews", icon: Star },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/");
  };

  return (
    <aside className="flex flex-col w-full md:w-64 bg-background border-r border-border/50 h-full md:h-screen sticky top-0">
      {/* Logo - শুধু ডেস্কটপে দেখাবে (মোবাইলে মেইন হেডারে থাকবে) */}
      <div className="h-16 hidden md:flex items-center px-6 border-b border-border/50">
        <Link href="/" className="font-bold text-xl font-heading tracking-tight">
          <span className="text-primary">Tamam</span> Ponno
        </Link>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;

          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-primary"
              )}
            >
              <Icon className="w-5 h-5" />
              {link.name}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-border/50 space-y-2">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-secondary/50 hover:text-primary transition-all"
        >
          <Store className="w-5 h-5" />
          Back to Store
        </Link>
        <Button
          variant="ghost"
          onClick={handleSignOut}
          className="w-full justify-start gap-3 px-4 py-6 text-sm font-medium text-destructive hover:bg-destructive/10 hover:text-destructive rounded-xl"
        >
          <LogOut className="w-5 h-5" />
          Log out
        </Button>
      </div>
    </aside>
  );
}