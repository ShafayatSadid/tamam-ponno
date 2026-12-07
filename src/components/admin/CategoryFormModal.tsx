"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { createCategory, updateCategory } from "@/lib/api/adminApi";
import { Category } from "@/lib/api/categoryApi";

const slugify = (text: string) =>
  String(text)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-");

interface CategoryFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: Category | null;
  onSuccess: () => void;
}

// ✅ নামসহ ডিফল্ট এক্সপোর্ট
export default function CategoryFormModal({
  isOpen,
  onClose,
  category,
  onSuccess,
}: CategoryFormModalProps) {
  const [name, setName] = useState("");
  const [nameBn, setNameBn] = useState("");
  const [slug, setSlug] = useState("");
  const [image, setImage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (category) {
      setName(category.name);
      setNameBn(category.nameBn || "");
      setSlug(category.slug);
      setImage(category.image || "");
    } else {
      setName("");
      setNameBn("");
      setSlug("");
      setImage("");
    }
  }, [category, isOpen]);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    setSlug(slugify(val));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug) {
      toast.error("নাম এবং Slug আবশ্যক");
      return;
    }

    try {
      setIsSubmitting(true);
      const payload = { name, nameBn, slug, image };

      if (category) {
        await updateCategory(category._id, payload);
        toast.success("ক্যাটাগরি আপডেট হয়েছে!");
      } else {
        await createCategory(payload);
        toast.success("নতুন ক্যাটাগরি যোগ হয়েছে!");
      }
      onSuccess();
      onClose();
    } catch (error: any) {
      toast.error(error.message || "সমস্যা হয়েছে");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {category ? "ক্যাটাগরি এডিট করুন" : "নতুন ক্যাটাগরি"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div>
            <Label>নাম (English)</Label>
            <Input
              value={name}
              onChange={handleNameChange}
              placeholder="Jubba"
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label>নাম (বাংলা)</Label>
            <Input
              value={nameBn}
              onChange={(e) => setNameBn(e.target.value)}
              placeholder="জুব্বা"
              className="mt-1"
            />
          </div>
          <div>
            <Label>Slug (URL)</Label>
            <Input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="jubba"
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label>ইমেজ URL (ঐচ্ছিক)</Label>
            <Input
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://..."
              className="mt-1"
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              বাতিল
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {category ? "আপডেট করুন" : "যোগ করুন"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}