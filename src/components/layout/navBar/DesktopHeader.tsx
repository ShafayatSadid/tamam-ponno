"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, User, ShoppingBag, LogOut, LayoutDashboard, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useNavLinks } from "./NavMenu"; // ✅ useNavLinks ইমপোর্ট

export default function DesktopHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // ✅ হুক থেকে ডাইনামিক লিংক আনা হলো
  const { links, loading } = useNavLinks();

  const { data: session, isPending } = authClient.useSession();
  const isAdmin = (session?.user as { role?: string })?.role === "admin";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="hidden md:flex justify-between items-center px-8 py-5 bg-background border-b border-border/30">
      
      {/* 1. Left: Logo */}
      <Link href="/" className="relative flex items-center shrink-0 w-[20%]">
        <Image
          src="/primary-logo.svg"
          alt="Tamam Ponno"
          width={170}
          height={50}
          className="w-auto h-[46px] dark:hidden object-contain"
          priority
        />
        <Image
          src="/white-logo.svg"
          alt="Tamam Ponno"
          width={170}
          height={50}
          className="w-auto h-[46px] hidden dark:block object-contain"
          priority
        />
      </Link>

      {/* 2. Center: Dynamic Nav Menu */}
      <nav className="flex-1 flex justify-center items-center gap-8 lg:gap-10">
        {loading ? (
          <div className="flex gap-6 animate-pulse">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-4 w-14 bg-secondary/40 rounded-md" />
            ))}
          </div>
        ) : (
          links.map((link) => {
            const isActive = link.href.includes("?") 
              ? pathname + "?" + link.href.split("?")[1] === pathname + (typeof window !== "undefined" ? window.location.search : "")
              : pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm tracking-wide transition-all duration-300 relative py-1",
                  isActive ? "text-primary font-bold" : "text-muted-foreground hover:text-primary"
                )}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-[-4px] left-0 w-full h-[2px] bg-accent rounded-full" />
                )}
              </Link>
            );
          })
        )}
      </nav>

      {/* 3. Right: Icons & Search */}
      <div className="flex items-center justify-end gap-3 shrink-0 w-[20%]">
        
        {/* Search Dialog */}
        <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
          <DialogTrigger className="inline-flex items-center justify-center rounded-full hover:bg-secondary/80 hover:text-primary transition-colors h-11 w-11">
            <Search className="h-5 w-5" strokeWidth={1.5} />
            <span className="sr-only">Search</span>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] top-[20%] p-6">
            <DialogTitle className="sr-only">Search Products</DialogTitle>
            <form onSubmit={handleSearch} className="relative w-full mt-2">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                autoFocus
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for Jubba, Panjabi, Borkha..."
                className="w-full pl-12 pr-4 bg-secondary/20 border border-border/50 focus-visible:ring-1 focus-visible:ring-accent h-14 text-lg rounded-xl"
              />
            </form>
            <div className="mt-4 text-sm text-muted-foreground text-center">
              Press <kbd className="bg-secondary px-2 py-1 rounded text-xs border border-border">Enter</kbd> to search
            </div>
          </DialogContent>
        </Dialog>

        {/* Profile / User Auth */}
        {isPending ? (
          <div className="h-10 w-10 animate-pulse rounded-full bg-secondary/50" />
        ) : session?.user ? (
          <DropdownMenu>
            <DropdownMenuTrigger className="outline-none">
              <Avatar className="h-9 w-9 cursor-pointer ring-1 ring-border hover:ring-primary transition-all">
                <AvatarImage src={session.user.image || ""} alt={session.user.name || "User"} />
                <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                  {session.user.name?.slice(0, 2).toUpperCase() || "TP"}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-xl shadow-lg border-border/50">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-semibold leading-none">{session.user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {session.user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push("/orders")} className="cursor-pointer">
                <Package className="mr-2 h-4 w-4" />
                <span>My Orders</span>
              </DropdownMenuItem>
              {isAdmin && (
                <DropdownMenuItem onClick={() => router.push("/dashboard")} className="cursor-pointer">
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  <span>Dashboard</span>
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={handleSignOut} 
                className="cursor-pointer text-destructive focus:text-destructive"
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Link href="/login">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-secondary/80 hover:text-primary transition-colors h-11 w-11">
              <User className="h-5 w-5" strokeWidth={1.5} />
              <span className="sr-only">Profile</span>
            </Button>
          </Link>
        )}

        {/* Cart */}
        <Button variant="ghost" size="icon" className="rounded-full hover:bg-secondary/80 relative group h-11 w-11">
          <ShoppingBag className="h-5 w-5 group-hover:text-primary transition-colors" strokeWidth={1.5} />
          <Badge
            variant="default"
            className="absolute top-0 right-0 flex h-4 min-w-[16px] px-1 items-center justify-center rounded-full bg-accent text-accent-foreground text-[10px] font-bold border-2 border-background"
          >
            0
          </Badge>
          <span className="sr-only">Cart</span>
        </Button>
      </div>
    </div>
  );
}