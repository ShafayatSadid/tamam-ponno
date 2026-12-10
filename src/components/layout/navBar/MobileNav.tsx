"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingBag, User, LogOut, LayoutDashboard, MapPin } from "lucide-react"; // ✅ MapPin আইকন
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useNavLinks } from "./NavMenu";
import { CiMenuFries } from "react-icons/ci";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { useCartStore } from "@/store/cartStore";
import CartDrawer from "@/components/cart/CartDrawer";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const { links, loading } = useNavLinks();
  
  const cartItems = useCartStore((state) => state.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const { data: session, isPending } = authClient.useSession();
  const isAdmin = (session?.user as { role?: string })?.role === "admin";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsOpen(false);
      setSearchQuery("");
    }
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    setIsOpen(false);
    router.push("/");
    router.refresh();
  };

  return (
    <div className="md:hidden flex justify-between items-center px-4 py-3 bg-background border-b border-border/40">
      {/* Left: Hamburger Menu */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger className="inline-flex items-center justify-center rounded-md hover:bg-secondary/80 h-9 w-9 -ml-2">
          <CiMenuFries className="h-5 w-5" />
          <span className="sr-only">Open Menu</span>
        </SheetTrigger>

        <SheetContent side="left" className="w-[300px] sm:w-[350px] flex flex-col p-0">
          <SheetHeader className="p-6 border-b border-border/40 text-left">
            <SheetTitle>
              <Link href="/" onClick={() => setIsOpen(false)} className="block">
                <Image
                  src="/primary-logo.svg"
                  alt="Tamam Ponno"
                  width={140}
                  height={40}
                  className="w-auto h-8 dark:hidden"
                />
                <Image
                  src="/white-logo.svg"
                  alt="Tamam Ponno"
                  width={140}
                  height={40}
                  className="w-auto h-8 hidden dark:block"
                />
              </Link>
            </SheetTitle>
          </SheetHeader>

          {/* Mobile Search Bar inside the menu */}
          <div className="px-6 pt-4">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2 bg-secondary/30 border border-border/50 rounded-full text-sm focus:outline-none focus:border-primary"
              />
            </form>
          </div>

          {/* Nav Links (Dynamic) */}
          <div className="flex flex-col py-2 flex-1 overflow-y-auto mt-2">
            {loading ? (
              <div className="px-6 py-4 space-y-3 animate-pulse">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-4 w-1/2 bg-secondary/40 rounded-md" />
                ))}
              </div>
            ) : (
              links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-3.5 text-sm font-semibold capitalize text-foreground hover:bg-secondary/50 hover:text-primary transition-colors border-b border-border/10 last:border-none"
                >
                  {link.name}
                </Link>
              ))
            )}
          </div>

          {/* Bottom Section (Profile & Cart & Auth) */}
          <div className="border-t border-border/40">
            {session?.user && (
              <div className="px-6 py-4 bg-secondary/5 flex items-center gap-3 border-b border-border/10">
                <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {session.user.name?.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex flex-col truncate">
                  <span className="text-sm font-semibold truncate">{session.user.name}</span>
                  <span className="text-xs text-muted-foreground truncate">{session.user.email}</span>
                </div>
              </div>
            )}

            <div className="p-4 flex flex-col gap-2">
              {/* ✅ Track Order লিংক (লগইন থাকলে) */}
              {session?.user && (
                <Link
                  href="/track-order"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-primary hover:bg-secondary/50 rounded-lg transition-colors"
                >
                  <MapPin className="h-4 w-4" />
                  Track Order
                </Link>
              )}

              <div className="flex items-center justify-around mt-2">
                {isPending ? (
                  <div className="h-10 w-16 animate-pulse bg-secondary/30 rounded-md" />
                ) : session?.user ? (
                  <>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        onClick={() => setIsOpen(false)}
                        className="flex flex-col gap-1.5 py-2 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <LayoutDashboard className="h-5 w-5" />
                        <span className="text-[11px] font-medium">Dashboard</span>
                      </Link>
                    )}
                    <button
                      onClick={handleSignOut}
                      className="flex flex-col gap-1.5 py-2 text-destructive hover:text-destructive/80 transition-colors"
                    >
                      <LogOut className="h-5 w-5" />
                      <span className="text-[11px] font-medium">Logout</span>
                    </button>
                  </>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="flex flex-col gap-1.5 py-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <User className="h-5 w-5" />
                    <span className="text-[11px] font-medium">Login</span>
                  </Link>
                )}

                {/* ✅ Cart Drawer মোবাইলে */}
                <CartDrawer>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="flex flex-col gap-1.5 py-2 text-muted-foreground hover:text-primary transition-colors relative"
                  >
                    <ShoppingBag className="h-5 w-5" />
                    <span className="text-[11px] font-medium">Cart</span>
                    {totalItems > 0 && (
                      <Badge className="absolute top-0 right-2 h-4 w-4 p-0 flex items-center justify-center bg-accent text-accent-foreground text-[9px] font-bold">
                        {totalItems}
                      </Badge>
                    )}
                  </button>
                </CartDrawer>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Center: Logo */}
      <Link href="/" className="flex items-center">
        <Image
          src="/primary-logo.svg"
          alt="Tamam Ponno"
          width={120}
          height={30}
          className="w-auto h-7 dark:hidden object-contain"
          priority
        />
        <Image
          src="/white-logo.svg"
          alt="Tamam Ponno"
          width={120}
          height={30}
          className="w-auto h-7 hidden dark:block object-contain"
          priority
        />
      </Link>

      {/* Right: Search & Cart Icons */}
      <div className="flex items-center gap-1 -mr-2">
        <Link href="/products" className="inline-flex">
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-secondary/80 hover:text-primary">
            <Search className="h-5 w-5" />
          </Button>
        </Link>

        {/* ✅ Cart Drawer মোবাইলে (আইকনে) */}
        <CartDrawer>
          <Button variant="ghost" size="icon" className="rounded-full relative hover:bg-secondary/80 hover:text-primary">
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <Badge className="absolute top-0 right-0 h-4 w-4 p-0 flex items-center justify-center rounded-full bg-accent text-accent-foreground text-[9px] font-bold border-2 border-background">
                {totalItems}
              </Badge>
            )}
          </Button>
        </CartDrawer>
      </div>
    </div>
  );
}