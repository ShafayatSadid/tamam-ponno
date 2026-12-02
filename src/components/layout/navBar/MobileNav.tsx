"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks } from "./NavMenu";

export default function MobileNav() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="md:hidden flex justify-between items-center px-4 py-3 bg-background border-b border-border/40">
            {/* Left: Hamburger Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger
                    render={
                        <Button variant="ghost" size="icon" className="-ml-2" />
                    }
                >
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open Menu</span>
                </SheetTrigger>

                <SheetContent
                    side="left"
                    className="w-[300px] sm:w-[350px] flex flex-col p-0"
                >
                    <SheetHeader className="p-6 border-b border-border/40 text-left">
                        {/* Mobile Logo (Dark Mode supported) */}

                        <SheetTitle
                            render={
                                <Link href="/" onClick={() => setIsOpen(false)} />
                            }
                        >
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
                        </SheetTitle>
                    </SheetHeader>

                    {/* Nav Links */}
                    <div className="flex flex-col py-4 flex-1 overflow-y-auto">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="px-6 py-4 text-base font-medium text-foreground hover:bg-secondary/50 hover:text-primary transition-colors border-b border-border/10 last:border-none"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Bottom Icons (Profile & Cart) */}
                    <div className="p-6 border-t border-border/40 flex items-center justify-around bg-secondary/20">
                        <Button
                            variant="ghost"
                            className="flex flex-col gap-1 h-auto py-2 text-muted-foreground hover:text-primary"
                        >
                            <User className="h-5 w-5" />
                            <span className="text-xs">Profile</span>
                        </Button>
                        <Button
                            variant="ghost"
                            className="flex flex-col gap-1 h-auto py-2 text-muted-foreground hover:text-primary relative"
                        >
                            <ShoppingBag className="h-5 w-5" />
                            <span className="text-xs">Cart</span>
                            <Badge className="absolute top-1 right-2 h-4 w-4 p-0 flex items-center justify-center bg-accent text-accent-foreground text-[9px]">
                                0
                            </Badge>
                        </Button>
                    </div>
                </SheetContent>
            </Sheet>

            {/* Center: Logo */}
            <Link href="/" className="flex items-center">
                <Image
                    src="/primary-logo.svg"
                    alt="Tamam Ponno"
                    width={130}
                    height={35}
                    className="w-auto h-8 dark:hidden object-contain"
                    priority
                />
                <Image
                    src="/white-logo.svg"
                    alt="Tamam Ponno"
                    width={130}
                    height={35}
                    className="w-auto h-8 hidden dark:block object-contain"
                    priority
                />
            </Link>

            {/* Right: Search & Cart Icons */}
            <div className="flex items-center gap-1 -mr-2">
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Search className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full relative">
                    <ShoppingBag className="h-5 w-5" />
                    <Badge className="absolute top-0 right-0 h-4 w-4 p-0 flex items-center justify-center rounded-full bg-accent text-accent-foreground text-[9px] font-bold border-2 border-background">
                        0
                    </Badge>
                </Button>
            </div>
        </div>
    );
}