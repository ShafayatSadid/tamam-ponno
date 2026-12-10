"use client";

import { useEffect, useState } from "react";
import { getCategories, Category } from "@/lib/api/categoryApi";
import { getAdminProducts, deleteCategory } from "@/lib/api/adminApi"; // ✅ প্রোডাক্ট কাউন্টের জন্য
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Loader2 } from "lucide-react";
import CategoryFormModal from "@/components/admin/CategoryFormModal";
import { toast } from "sonner";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [productCounts, setProductCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      // ১. ক্যাটাগরি লোড
      const cats = await getCategories();
      setCategories(cats);

      // ২. প্রোডাক্ট লোড করে ক্যাটাগরি অনুযায়ী কাউন্ট করা
      const products = await getAdminProducts();
      const counts: Record<string, number> = {};
      
      products.forEach((p) => {
        counts[p.category] = (counts[p.category] || 0) + 1;
      });
      
      setProductCounts(counts);
    } catch (error: any) {
      toast.error(error.message || "ডাটা লোড করতে সমস্যা হয়েছে");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id: string, categorySlug: string) => {
    // ফ্রন্টএন্ডেও চেক করা হলো (ব্যাকএন্ডে থাকলেও UX-এর জন্য)
    const count = productCounts[categorySlug] || 0;
    if (count > 0) {
      toast.error(`এই ক্যাটাগরিতে ${count}টি প্রোডাক্ট আছে। আগে প্রোডাক্টগুলো সরান।`);
      return;
    }

    try {
      await deleteCategory(id);
      toast.success("ক্যাটাগরি ডিলিট হয়েছে");
      setCategories((prev) => prev.filter((c) => c._id !== id));
    } catch (error: any) {
      toast.error(error.message || "ডিলিট করা যায়নি");
    }
  };

  const openEditModal = (category: Category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const openAddModal = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="bg-background border border-border/50 rounded-xl p-6 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold font-heading">Categories</h1>
          <p className="text-sm text-muted-foreground mt-1">
            মোট {categories.length}টি ক্যাটাগরি
          </p>
        </div>
        <Button onClick={openAddModal} className="rounded-full gap-2">
          <Plus className="w-4 h-4" />
          Add Category
        </Button>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/20 hover:bg-secondary/20">
              <TableHead className="font-bold">Category Name (English)</TableHead>
              <TableHead className="font-bold">Category Name (Bangla)</TableHead>
              <TableHead className="font-bold">Slug</TableHead>
              <TableHead className="font-bold text-center">Total Products</TableHead>
              <TableHead className="font-bold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                  কোনো ক্যাটাগরি পাওয়া যায়নি।
                </TableCell>
              </TableRow>
            ) : (
              categories.map((cat) => {
                const productCount = productCounts[cat.slug] || 0;
                return (
                  <TableRow key={cat._id}>
                    <TableCell className="font-medium">{cat.name}</TableCell>
                    <TableCell>{cat.nameBn || "—"}</TableCell>
                    <TableCell className="text-muted-foreground">/{cat.slug}</TableCell>
                    <TableCell className="text-center">
                      <span className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium ${productCount > 0 ? 'bg-primary/10 text-primary' : 'bg-secondary/50 text-muted-foreground'}`}>
                        {productCount}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-primary"
                          onClick={() => openEditModal(cat)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        
                        {productCount > 0 ? (
                          // প্রোডাক্ট থাকলে ডিলিট বাটন ডিজেবল
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground opacity-50 cursor-not-allowed"
                            disabled
                            title="প্রোডাক্ট থাকায় ডিলিট করা যাবে না"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        ) : (
                          // প্রোডাক্ট না থাকলে ডিলিট করা যাবে
                          <AlertDialog>
                            <AlertDialogTrigger
                              render={
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              }
                            />
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>আপনি কি নিশ্চিত?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  "{cat.name}" ক্যাটাগরিটি ডিলিট হয়ে যাবে। এই কাজটি ফিরিয়ে আনা যাবে না।
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>বাতিল</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(cat._id, cat.slug)}
                                  className="bg-destructive hover:bg-destructive/90"
                                >
                                  ডিলিট করুন
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Modal */}
      <CategoryFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        category={editingCategory}
        onSuccess={loadData}
      />
    </div>
  );
}