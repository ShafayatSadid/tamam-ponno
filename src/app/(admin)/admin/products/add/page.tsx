import ProductForm from "@/components/admin/ProductForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AddProductPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link href="/admin/products" className="text-sm text-muted-foreground flex items-center gap-1 hover:text-primary transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" /> প্রোডাক্ট লিস্টে ফিরুন
        </Link>
        <h1 className="text-2xl font-bold font-heading">নতুন প্রোডাক্ট যোগ করুন</h1>
      </div>
      
      <div className="bg-background border border-border/50 p-6 md:p-8 rounded-xl shadow-sm">
        <ProductForm />
      </div>
    </div>
  );
}