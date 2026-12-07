"use client";

import React, { useState } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
} from "@/components/ui/sheet";
import Link from "next/link";

export default function AdminLayoutWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-secondary/10">
            {/* Desktop Sidebar */}
            <div className="hidden md:block">
                <AdminSidebar />
            </div>

            {/* Mobile Sidebar (Drawer) */}
            <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-background border-b border-border/50 px-4 py-3 flex items-center justify-between">
                <Link href="/admin" className="font-bold text-lg font-heading tracking-tight">
                    <span className="text-primary">Tamam</span> Ponno
                </Link>

                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    {/* ✅ Base UI-এর জন্য render প্রপ ব্যবহার করা হলো */}
                    <SheetTrigger
                        render={
                            <Button variant="ghost" size="icon" className="rounded-md">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">Open Menu</span>
                            </Button>
                        }
                    />

                    <SheetContent side="left" className="p-0 w-[280px] pt-12">
                        <SheetTitle className="sr-only">Admin Menu</SheetTitle>
                        <AdminSidebar />
                    </SheetContent>
                </Sheet>
            </div>

            {/* Main Content (Add top padding for mobile header) */}
            <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen pt-20 md:pt-8">
                <div className="max-w-7xl mx-auto">{children}</div>
            </main>
        </div>
    );
}