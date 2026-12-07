"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import { createProduct } from "@/lib/api/adminApi";

// ─── Zod Schema ───
const formSchema = z.object({
    name: z.string().min(3, "নাম কমপক্ষে ৩ অক্ষরের হতে হবে"),
    slug: z.string().min(3, "Slug আবশ্যক"),
    category: z.string().min(1, "ক্যাটাগরি নির্বাচন করুন"),
    description: z.string().optional(),
    price: z.coerce.number().min(1, "দাম আবশ্যক"),
    stock: z.coerce.number().min(0, "স্টক আবশ্যক"),
    images: z.array(z.string()).min(1, "কমপক্ষে ১টি ছবি যোগ করুন"),
    variants: z.array(
        z.object({
            size: z.string().min(1, "সাইজ আবশ্যক"),
            stock: z.coerce.number().min(0, "স্টক ০ বা তার বেশি হতে হবে"),
        })
    ).optional(),
    featured: z.boolean().default(false),
    newArrival: z.boolean().default(false),
    bestSeller: z.boolean().default(false),
});

type FormValues = z.infer<typeof formSchema>;

export default function ProductForm() {
    const router = useRouter();
    const [categories, setCategories] = useState<Category[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [hasVariants, setHasVariants] = useState(false);

    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            slug: "",
            category: "",
            description: "",
            price: 0,
            stock: 0,
            images: [],
            variants: [],
            featured: false,
            newArrival: true,
            bestSeller: false,
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "variants",
    });

    useEffect(() => {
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

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const name = e.target.value;
        setValue("name", name);
        const generatedSlug = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
        setValue("slug", generatedSlug);
    };

    const onSubmit = async (data: FormValues) => {
        try {
            setIsSubmitting(true);

            const payload = {
                ...data,
                variants: hasVariants ? data.variants : [],
                stock: hasVariants
                    ? data.variants?.reduce((sum, v) => sum + v.stock, 0)
                    : data.stock,
            };

            await createProduct(payload);
            toast.success("প্রোডাক্ট সফলভাবে যোগ হয়েছে!");
            router.push("/admin/products");
            router.refresh();
        } catch (error: any) {
            toast.error(error.message || "প্রোডাক্ট যোগ করতে সমস্যা হয়েছে");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                    <Label>প্রোডাক্টের নাম</Label>
                    <Controller
                        name="name"
                        control={control}
                        render={({ field }) => (
                            <Input
                                placeholder="Premium Cotton Jubba"
                                {...field}
                                onChange={handleNameChange}
                                className="mt-2"
                            />
                        )}
                    />
                    {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
                </div>

                {/* Slug */}
                <div>
                    <Label>Slug (URL)</Label>
                    <Controller
                        name="slug"
                        control={control}
                        render={({ field }) => (
                            <Input placeholder="premium-cotton-jubba" {...field} className="mt-2" />
                        )}
                    />
                    {errors.slug && <p className="text-sm text-destructive mt-1">{errors.slug.message}</p>}
                </div>


                {/* Category */}
                <div>
                    <Label>ক্যাটাগরি</Label>
                    <Controller
                        name="category"
                        control={control}
                        render={({ field }) => (
                            <Select onValueChange={field.onChange} value={field.value}>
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
                        )}
                    />
                    {errors.category && <p className="text-sm text-destructive mt-1">{errors.category.message}</p>}
                </div>

                {/* Price */}
                <div>
                    <Label>দাম (৳)</Label>
                    <Controller
                        name="price"
                        control={control}
                        render={({ field }) => (
                            <Input type="number" placeholder="1990" {...field} className="mt-2" />
                        )}
                    />
                    {errors.price && <p className="text-sm text-destructive mt-1">{errors.price.message}</p>}
                </div>
            </div>

            {/* Description */}
            <div>
                <Label>বর্ণনা (ঐচ্ছিক)</Label>
                <Controller
                    name="description"
                    control={control}
                    render={({ field }) => (
                        <Textarea placeholder="প্রোডাক্টের বিস্তারিত..." className="min-h-[120px] mt-2" {...field} />
                    )}
                />
            </div>

            {/* Images */}
            <div>
                <Label>প্রোডাক্টের ছবি</Label>
                <Controller
                    name="images"
                    control={control}
                    render={({ field }) => (
                        <ProductImageUploader images={field.value} onChange={field.onChange} />
                    )}
                />
                {errors.images && <p className="text-sm text-destructive mt-1">{errors.images.message}</p>}
            </div>

            {/* Variants Switch */}
            <div className="flex items-center gap-4 p-4 border rounded-lg bg-secondary/10">
                <Switch checked={hasVariants} onCheckedChange={setHasVariants} />
                <div>
                    <p className="font-medium text-sm">সাইজ ভ্যারিয়েন্ট আছে?</p>
                    <p className="text-xs text-muted-foreground">M, L, XL অনুযায়ী আলাদা স্টক সেট করুন</p>
                </div>
            </div>

            {/* Stock (If no variants) */}
            {!hasVariants && (
                <div>
                    <Label>মোট স্টক</Label>
                    <Controller
                        name="stock"
                        control={control}
                        render={({ field }) => (
                            <Input type="number" placeholder="50" {...field} className="mt-2 max-w-xs" />
                        )}
                    />
                    {errors.stock && <p className="text-sm text-destructive mt-1">{errors.stock.message}</p>}
                </div>
            )}

            {/* Variants List */}
            {hasVariants && (
                <div className="space-y-4">
                    {fields.map((field, index) => (
                        <div key={field.id} className="flex items-end gap-3 p-3 border rounded-lg bg-background">
                            <div className="flex-1">
                                <Label>সাইজ</Label>
                                <Controller
                                    name={`variants.${index}.size`}
                                    control={control}
                                    render={({ field }) => <Input placeholder="M / L / XL" {...field} className="mt-2" />}
                                />
                            </div>
                            <div className="flex-1">
                                <Label>স্টক</Label>
                                <Controller
                                    name={`variants.${index}.stock`}
                                    control={control}
                                    render={({ field }) => <Input type="number" placeholder="10" {...field} className="mt-2" />}
                                />
                            </div>
                            <Button type="button" variant="destructive" size="icon" onClick={() => remove(index)}>
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    ))}
                    <Button type="button" variant="outline" onClick={() => append({ size: "", stock: 0 })} className="w-full border-dashed">
                        <Plus className="w-4 h-4 mr-2" />
                        নতুন সাইজ যোগ করুন
                    </Button>
                </div>
            )}

            {/* Flags */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <Label className="text-base">Featured</Label>
                    <Controller
                        name="featured"
                        control={control}
                        render={({ field }) => <Switch checked={field.value} onCheckedChange={field.onChange} />}
                    />
                </div>
                <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <Label className="text-base">New Arrival</Label>
                    <Controller
                        name="newArrival"
                        control={control}
                        render={({ field }) => <Switch checked={field.value} onCheckedChange={field.onChange} />}
                    />
                </div>
                <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <Label className="text-base">Best Seller</Label>
                    <Controller
                        name="bestSeller"
                        control={control}
                        render={({ field }) => <Switch checked={field.value} onCheckedChange={field.onChange} />}
                    />
                </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
                <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto px-8">
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isSubmitting ? "সেভ হচ্ছে..." : "প্রোডাক্ট সেভ করুন"}
                </Button>
            </div>

        </form>
    );
}