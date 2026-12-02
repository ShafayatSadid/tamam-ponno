"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, User, ShoppingBag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function DesktopHeader() {
    return (
        <div className="hidden md:flex justify-between items-center px-8 py-4 bg-background border-b border-border/40">

            {/* 1. Left: Logo */}
            <Link href="/" className="relative flex items-center">
                <Image
                    src="/primary-logo.svg"
                    alt="Tamam Ponno"
                    width={160}
                    height={45}
                    className="w-auto h-10 dark:hidden object-contain"
                    priority
                />
                <Image
                    src="/white-logo.svg"
                    alt="Tamam Ponno"
                    width={160}
                    height={45}
                    className="w-auto h-10 hidden dark:block object-contain"
                    priority
                />
            </Link>

            {/* 2. Center: Search Bar */}
            <div className="flex-1 max-w-xl mx-8">
                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input
                        type="search"
                        placeholder="Search for Jubba, Panjabi, Borkha..."
                        className="w-full pl-10 bg-secondary/50 border-transparent focus-visible:ring-1 focus-visible:ring-primary focus-visible:bg-background transition-all rounded-full h-10"
                    />
                </div>
            </div>

            {/* 3. Right: Icons */}
            <div className="flex items-center gap-2">
                {/* Profile */}
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-secondary/80">
                    <User className="h-5 w-5" />
                    <span className="sr-only">Profile</span>
                </Button>

                {/* Cart */}

                <Button variant="ghost" size="icon" className="rounded-full hover:bg-secondary/80 relative group">
                    <ShoppingBag className="h-5 w-5 group-hover:text-primary transition-colors" />

                    {/* Premium Cart Badge */}
                    <Badge
                        variant="default"
                        className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-[10px] font-bold p-0 border-2 border-background shadow-sm"
                    >
                        0
                    </Badge>

                    <span className="sr-only">Cart</span>
                </Button>
            </div>
        </div>
    );
}