"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getAdminProducts, deleteAdminProduct } from "@/lib/api/adminApi";
import { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Loader2, PackageSearch } from "lucide-react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // ডাটা লোড
    const loadProducts = async () => {
        try {
            setLoading(true);
            const data = await getAdminProducts();
            setProducts(data);
        } catch (err: any) {
            setError(err.message || "প্রোডাক্ট লোড করতে সমস্যা হয়েছে");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    // ডিলিট হ্যান্ডলার
    const handleDelete = async (id: string) => {
        try {
            await deleteAdminProduct(id);
            toast.success("প্রোডাক্ট সফলভাবে ডিলিট হয়েছে");
            setProducts((prev) => prev.filter((p) => p._id !== id));
        } catch (err: any) {
            toast.error(err.message || "ডিলিট করা যায়নি");
        }
    };

    if (loading) {
        return (
            <div className="flex h-[60vh] items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex h-[60vh] items-center justify-center text-destructive">
                {error}
            </div>
        );
    }

    return (
        <div>
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-2xl font-bold font-heading">Products</h1>
                    <p className="text-sm text-muted-foreground mt-1">মোট {products.length}টি পণ্য</p>
                </div>
                <Link href="/admin/products/add">
                    <Button className="rounded-full gap-2">
                        <Plus className="w-4 h-4" />
                        Add Product
                    </Button>
                </Link>
            </div>

            {/* Empty State */}
            {products.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-[50vh] bg-secondary/10 rounded-xl border border-border/50">
                    <PackageSearch className="w-12 h-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground font-medium">কোনো প্রোডাক্ট পাওয়া যায়নি।</p>
                    <Link href="/admin/products/add" className="mt-4">
                        <Button variant="outline">নতুন প্রোডাক্ট যোগ করুন</Button>
                    </Link>
                </div>
            ) : (
                /* Product Card Grid */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {products.map((product) => {
                        const totalStock = product.variants && product.variants.length > 0
                            ? product.variants.reduce((sum, v) => sum + v.stock, 0)
                            : product.stock;

                        return (
                            <div
                                key={product._id}
                                className="bg-background border border-border/60 rounded-xl p-4 flex flex-col shadow-sm group"
                            >
                                {/* Image & Badges */}
                                <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-secondary/20 mb-4">
                                    <Image
                                        src={product.images[0] || "/images/placeholder.jpg"}
                                        alt={product.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {totalStock === 0 ? (
                                        <Badge variant="destructive" className="absolute top-2 right-2">Out of Stock</Badge>
                                    ) : totalStock <= 5 ? (
                                        <Badge variant="secondary" className="absolute top-2 right-2 bg-orange-100 text-orange-700">Low Stock</Badge>
                                    ) : null}
                                </div>

                                {/* Info */}
                                <div className="flex-1 flex flex-col">
                                    <span className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{product.category}</span>
                                    <h3 className="font-semibold text-foreground line-clamp-2 leading-tight mb-2">{product.name}</h3>

                                    <div className="mt-auto pt-3 flex items-center justify-between border-t border-border/40">
                                        <div>
                                            <p className="font-bold text-primary">৳ {product.price}</p>
                                            <p className="text-xs text-muted-foreground">Stock: {totalStock}</p>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex gap-1">
                                            <Link href={`/admin/products/edit/${product.slug}`}>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                                                    <Edit className="w-4 h-4" />
                                                </Button>
                                            </Link>

                                            <AlertDialog>

                                                <AlertDialog>
                                                    {/* ✅ asChild বাদ দিয়ে render প্রপ্স ব্যবহার করা হলো */}
                                                    <AlertDialogTrigger
                                                        render={
                                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                                                                <Trash2 className="w-4 h-4" />
                                                            </Button>
                                                        }
                                                    />
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>আপনি কি নিশ্চিত?</AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                এই প্রোডাক্টটি স্থায়ীভাবে ডিলিট হয়ে যাবে। এই কাজটি ফিরিয়ে আনা যাবে না।
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>বাতিল</AlertDialogCancel>
                                                            <AlertDialogAction
                                                                onClick={() => handleDelete(product._id)}
                                                                className="bg-destructive hover:bg-destructive/90"
                                                            >
                                                                ডিলিট করুন
                                                            </AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>

                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>আপনি কি নিশ্চিত?</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            এই প্রোডাক্টটি স্থায়ীভাবে ডিলিট হয়ে যাবে। এই কাজটি ফিরিয়ে আনা যাবে না।
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>বাতিল</AlertDialogCancel>
                                                        <AlertDialogAction
                                                            onClick={() => handleDelete(product._id)}
                                                            className="bg-destructive hover:bg-destructive/90"
                                                        >
                                                            ডিলিট করুন
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}