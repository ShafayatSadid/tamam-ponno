"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getCategories, Category } from "@/lib/api/categoryApi";
import { deleteCategory } from "@/lib/api/adminApi";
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

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await getCategories();
      setCategories(data);
    } catch (error: any) {
      toast.error(error.message || "ক্যাটাগরি লোড করতে সমস্যা হয়েছে");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleDelete = async (id: string) => {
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
    <div>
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

      {/* List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <div
            key={cat._id}
            className="bg-background border border-border/60 rounded-xl p-4 flex flex-col shadow-sm"
          >
            <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-secondary/20 mb-4">
              <Image
                src={cat.image || "/images/placeholder.jpg"}
                alt={cat.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 flex flex-col">
              <h3 className="font-semibold text-foreground">{cat.name}</h3>
              <p className="text-sm text-muted-foreground">{cat.nameBn || "—"}</p>
              <p className="text-xs text-muted-foreground mt-1">/{cat.slug}</p>
            </div>
            <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-border/40">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-primary"
                onClick={() => openEditModal(cat)}
              >
                <Edit className="w-4 h-4" />
              </Button>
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
                      onClick={() => handleDelete(cat._id)}
                      className="bg-destructive hover:bg-destructive/90"
                    >
                      ডিলিট করুন
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <CategoryFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        category={editingCategory}
        onSuccess={loadCategories}
      />
    </div>
  );
}