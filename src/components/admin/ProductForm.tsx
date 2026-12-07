"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Plus, Trash2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import ProductImageUploader from "./ProductImageUploader";
import { getCategories, Category } from "@/lib/api/categoryApi";
import { createProduct, updateProduct } from "@/lib/api/adminApi";
import { Product } from "@/types/product";

// ডিফল্ট ভ্যালু
const INITIAL_FORM = {
  name: "",
  slug: "",
  category: "",
  description: "",
  price: "",
  stock: "",
  images: [] as string[],
  variantsEnabled: false,
  variants: [] as { size: string; stock: string }[],
  featured: false,
  newArrival: true,
  bestSeller: false,
};

const slugify = (text: string) =>
  String(text)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-");

// ✅ product প্রপ্স যোগ করা হলো
export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // ফর্মের স্টেট (যদি product থাকে, তবে সেটার ডাটা দিয়ে ইনিশিয়ালাইজ)
  const [formData, setFormData] = useState(() => {
    if (product) {
      return {
        name: product.name || "",
        slug: product.slug || "",
        category: product.category || "",
        description: product.description || "",
        price: product.price?.toString() || "",
        stock: product.stock?.toString() || "",
        images: product.images || [],
        variantsEnabled: product.variants && product.variants.length > 0,
        variants: product.variants?.map((v) => ({
          size: v.size,
          stock: v.stock.toString(),
        })) || [],
        featured: product.featured || false,
        newArrival: product.newArrival || false,
        bestSeller: product.bestSeller || false,
      };
    }
    return INITIAL_FORM;
  });

  // ক্যাটাগরি ফেচ
  useEffect(() => {
    setIsMounted(true);

    async function fetchCats() {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        toast.error("ক্যাটাগরি লোড করতে সমস্যা হয়েছে");
      }
    }
    fetchCats();
  }, []);

  const updateField = (field: keyof typeof INITIAL_FORM, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    const prevAutoSlug = slugify(formData.name);
    const shouldAutoUpdate = !formData.slug || formData.slug === prevAutoSlug;
    
    setFormData((prev) => ({
      ...prev,
      name,
      ...(shouldAutoUpdate ? { slug: slugify(name) } : {}),
    }));
  };

  const addVariant = () => {
    setFormData((prev) => ({
      ...prev,
      variants: [...prev.variants, { size: "", stock: "" }],
    }));
  };

  const updateVariant = (index: number, field: "size" | "stock", value: string) => {
    setFormData((prev) => {
      const newVariants = [...prev.variants];
      newVariants[index][field] = value;
      return { ...prev, variants: newVariants };
    });
  };

  const removeVariant = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      variants: prev.variants.filter((_, i) => i !== index),
    }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.slug || !formData.category || !formData.price) {
      toast.error("সব প্রয়োজনীয় তথ্য পূরণ করুন");
      return;
    }
    if (formData.images.length === 0) {
      toast.error("কমপক্ষে ১টি ছবি যোগ করুন");
      return;
    }
    if (formData.variantsEnabled && formData.variants.some(v => !v.size || !v.stock)) {
      toast.error("সব ভ্যারিয়েন্টের সাইজ এবং স্টক পূরণ করুন");
      return;
    }

    try {
      setIsSubmitting(true);
      
      const payload = {
        name: formData.name.trim(),
        slug: formData.slug.trim(),
        category: formData.category,
        description: formData.description.trim(),
        price: Number(formData.price),
        images: formData.images,
        featured: formData.featured,
        newArrival: formData.newArrival,
        bestSeller: formData.bestSeller,
        variants: formData.variantsEnabled 
          ? formData.variants.map(v => ({ size: v.size, stock: Number(v.stock) }))
          : [],
        stock: formData.variantsEnabled 
          ? formData.variants.reduce((sum, v) => sum + Number(v.stock), 0) 
          : Number(formData.stock),
      };

      if (product) {
        // ✅ এডিট মোড
        await updateProduct(product._id, payload);
        toast.success("প্রোডাক্ট সফলভাবে আপডেট হয়েছে!");
      } else {
        // ✅ নতুন প্রোডাক্ট
        await createProduct(payload);
        toast.success("প্রোডাক্ট সফলভাবে যোগ হয়েছে!");
      }
      
      router.push("/admin/products");
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || "সমস্যা হয়েছে");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isMounted) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <Label>প্রোডাক্টের নাম</Label>
          <Input 
            value={formData.name}
            onChange={handleNameChange}
            placeholder="Premium Cotton Jubba" 
            className="mt-2"
          />
        </div>

        {/* Slug */}
        <div>
          <Label>Slug (URL)</Label>
          <Input 
            value={formData.slug}
            onChange={(e) => updateField("slug", slugify(e.target.value))}
            placeholder="premium-cotton-jubba" 
            className="mt-2" 
          />
        </div>

        {/* Category */}
        <div>
          <Label>ক্যাটাগরি</Label>
          <Select 
            onValueChange={(val) => updateField("category", val)} 
            value={formData.category}
          >
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="ক্যাটাগরি নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat._id} value={cat.slug}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Price */}
        <div>
          <Label>দাম (৳)</Label>
          <Input 
            type="number" 
            value={formData.price}
            onChange={(e) => updateField("price", e.target.value)}
            placeholder="1990" 
            className="mt-2" 
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <Label>বর্ণনা (ঐচ্ছিক)</Label>
        <Textarea 
          value={formData.description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="প্রোডাক্টের বিস্তারিত..." 
          className="min-h-[120px] mt-2" 
        />
      </div>

      {/* Images */}
      <div>
        <Label>প্রোডাক্টের ছবি</Label>
        <ProductImageUploader 
          images={formData.images} 
          onChange={(imgs) => updateField("images", imgs)} 
        />
      </div>

      {/* Variants Switch */}
      <div className="flex items-center gap-4 p-4 border rounded-lg bg-secondary/10">
        <Switch 
          checked={formData.variantsEnabled} 
          onCheckedChange={(checked) => updateField("variantsEnabled", checked)} 
        />
        <div>
          <p className="font-medium text-sm">সাইজ ভ্যারিয়েন্ট আছে?</p>
          <p className="text-xs text-muted-foreground">M, L, XL অনুযায়ী আলাদা স্টক সেট করুন</p>
        </div>
      </div>

      {/* Stock (If no variants) */}
      {!formData.variantsEnabled && (
        <div>
          <Label>মোট স্টক</Label>
          <Input 
            type="number" 
            value={formData.stock}
            onChange={(e) => updateField("stock", e.target.value)}
            placeholder="50" 
            className="mt-2 max-w-xs" 
          />
        </div>
      )}

      {/* Variants List */}
      {formData.variantsEnabled && (
        <div className="space-y-4">
          {formData.variants.map((field, index) => (
            <div key={index} className="flex items-end gap-3 p-3 border rounded-lg bg-background">
              <div className="flex-1">
                <Label>সাইজ</Label>
                <Input 
                  value={field.size}
                  onChange={(e) => updateVariant(index, "size", e.target.value)}
                  placeholder="M / L / XL" 
                  className="mt-2" 
                />
              </div>
              <div className="flex-1">
                <Label>স্টক</Label>
                <Input 
                  type="number" 
                  value={field.stock}
                  onChange={(e) => updateVariant(index, "stock", e.target.value)}
                  placeholder="10" 
                  className="mt-2" 
                />
              </div>
              <Button type="button" variant="destructive" size="icon" onClick={() => removeVariant(index)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" onClick={addVariant} className="w-full border-dashed">
            <Plus className="w-4 h-4 mr-2" />
            নতুন সাইজ যোগ করুন
          </Button>
        </div>
      )}

      {/* Flags */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex flex-row items-center justify-between rounded-lg border p-4">
          <Label className="text-base">Featured</Label>
          <Switch 
            checked={formData.featured} 
            onCheckedChange={(checked) => updateField("featured", checked)} 
          />
        </div>
        <div className="flex flex-row items-center justify-between rounded-lg border p-4">
          <Label className="text-base">New Arrival</Label>
          <Switch 
            checked={formData.newArrival} 
            onCheckedChange={(checked) => updateField("newArrival", checked)} 
          />
        </div>
        <div className="flex flex-row items-center justify-between rounded-lg border p-4">
          <Label className="text-base">Best Seller</Label>
          <Switch 
            checked={formData.bestSeller} 
            onCheckedChange={(checked) => updateField("bestSeller", checked)} 
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto px-8">
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isSubmitting ? "সেভ হচ্ছে..." : product ? "প্রোডাক্ট আপডেট করুন" : "প্রোডাক্ট সেভ করুন"}
        </Button>
      </div>
    </form>
  );
}