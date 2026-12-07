// app/(admin)/admin/products/edit/[slug]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { getProductById } from "@/lib/api/adminApi";
import { Product } from "@/types/product";
import { Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function EditProductPage() {
  const params = useParams();
  const slug = params.slug as string; // ✅ এখানে slug আসবে
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await getProductById(slug);
        setProduct(data);
      } catch (err: any) {
        setError(err.message || "প্রোডাক্ট লোড করা যায়নি");
      } finally {
        setLoading(false);
      }
    }
    if (slug) fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-20 text-destructive font-medium">
        {error || "প্রোডাক্ট পাওয়া যায়নি"}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link href="/admin/products" className="text-sm text-muted-foreground flex items-center gap-1 hover:text-primary transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" /> প্রোডাক্ট লিস্টে ফিরুন
        </Link>
        <h1 className="text-2xl font-bold font-heading">প্রোডাক্ট আপডেট করুন</h1>
      </div>
      
      <div className="bg-background border border-border/50 p-6 md:p-8 rounded-xl shadow-sm">
        <ProductForm product={product} />
      </div>
    </div>
  );
}