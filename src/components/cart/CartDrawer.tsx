"use client";

import { useCartStore } from "@/store/cartStore";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ShoppingBag, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function CartDrawer({ children }: { children?: React.ReactNode }) {
  const { items, updateQty, removeItem } = useCartStore();
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  // ✅ যদি children থাকে (যেমন কাস্টম বাটন), তবে সেটার ওপর ক্লিক করলে ড্রয়ার খুলবে
  // কিন্তু children-কে সরাসরি SheetTrigger-এর ভেতরে না রেখে, বাইরে রাখব।
  
  return (
    <Sheet>
      {/* ✅ এখানে children-কে SheetTrigger-এর ভেতরে রাখা হলো না */}
      <SheetTrigger className="relative inline-flex items-center justify-center rounded-full hover:bg-secondary/80 h-11 w-11">
        <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
        {items.length > 0 && (
          <Badge className="absolute top-0 right-0 flex h-4 min-w-[16px] px-1 items-center justify-center rounded-full bg-accent text-accent-foreground text-[10px] font-bold border-2 border-background">
            {items.reduce((sum, i) => sum + i.qty, 0)}
          </Badge>
        )}
      </SheetTrigger>
      
      <SheetContent className="w-[350px] sm:w-[400px] flex flex-col p-0" showCloseButton={false}>
        <SheetHeader className="p-4 border-b flex flex-row items-center justify-between space-y-0">
          <SheetTitle className="flex items-center gap-2">
            <span>Shopping Cart</span>
            <span className="text-sm text-muted-foreground font-normal">({items.length} items)</span>
          </SheetTitle>
          
          <SheetTrigger className="p-2 rounded-full hover:bg-secondary/80 text-muted-foreground transition-colors">
            <X className="w-5 h-5" />
          </SheetTrigger>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
              <ShoppingBag className="w-12 h-12 text-muted-foreground" />
              <p className="text-muted-foreground">Your cart is empty</p>
              <SheetTrigger className="inline-flex items-center justify-center rounded-full border border-border bg-background hover:bg-secondary/80 px-6 py-2 text-sm font-medium transition-colors">
                Continue Shopping
              </SheetTrigger>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className="flex gap-4 border-b pb-4">
                <div className="relative w-20 h-24 rounded-md overflow-hidden bg-secondary/20 shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-sm font-semibold line-clamp-1">{item.name}</h4>
                      {item.size && <p className="text-xs text-muted-foreground">Size: {item.size}</p>}
                    </div>
                    <button onClick={() => removeItem(item.key)} className="text-muted-foreground hover:text-destructive p-1">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center border rounded-md">
                      <button onClick={() => updateQty(item.key, item.qty - 1)} className="px-2 py-1 text-sm hover:bg-secondary">-</button>
                      <span className="px-3 text-sm">{item.qty}</span>
                      <button onClick={() => updateQty(item.key, item.qty + 1)} className="px-2 py-1 text-sm hover:bg-secondary">+</button>
                    </div>
                    <span className="font-bold text-sm">৳{item.price * item.qty}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t bg-background space-y-4">
            <div className="flex justify-between font-semibold">
              <span>Subtotal</span>
              <span>৳{subtotal}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Link href="/cart">
                <Button variant="outline" className="w-full rounded-full">View Cart</Button>
              </Link>
              <Link href="/checkout">
                <Button className="w-full rounded-full bg-primary">Checkout</Button>
              </Link>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}