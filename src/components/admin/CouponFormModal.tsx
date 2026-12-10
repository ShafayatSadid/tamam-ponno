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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createCoupon, updateCoupon, Coupon } from "@/lib/api/adminApi";

interface CouponFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  coupon?: Coupon | null;
  onSuccess: () => void;
}

export default function CouponFormModal({
  isOpen,
  onClose,
  coupon,
  onSuccess,
}: CouponFormModalProps) {
  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState<"percentage" | "fixed">("percentage");
  const [discountValue, setDiscountValue] = useState("");
  const [minPurchase, setMinPurchase] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (coupon) {
      setCode(coupon.code);
      setDiscountType(coupon.discountType);
      setDiscountValue(coupon.discountValue.toString());
      setMinPurchase(coupon.minPurchase.toString());
      setExpiryDate(
        coupon.expiryDate ? new Date(coupon.expiryDate).toISOString().split("T")[0] : ""
      );
    } else {
      setCode("");
      setDiscountType("percentage");
      setDiscountValue("");
      setMinPurchase("");
      setExpiryDate("");
    }
  }, [coupon, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !discountValue) {
      toast.error("কুপন কোড এবং ডিসকাউন্ট ভ্যালু আবশ্যক");
      return;
    }

    try {
      setIsSubmitting(true);
      const payload = {
        code: code.toUpperCase().trim(),
        discountType,
        discountValue: Number(discountValue),
        minPurchase: minPurchase ? Number(minPurchase) : 0,
        expiryDate: expiryDate ? new Date(expiryDate).toISOString() : null,
      };

      if (coupon) {
        await updateCoupon(coupon._id, payload);
        toast.success("কুপন আপডেট হয়েছে!");
      } else {
        await createCoupon(payload);
        toast.success("নতুন কুপন তৈরি হয়েছে!");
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
      <DialogContent className="sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle>
            {coupon ? "কুপন এডিট করুন" : "নতুন কুপন তৈরি করুন"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div>
            <Label>কুপন কোড</Label>
            <Input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="EID2026"
              className="mt-1 uppercase"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>ডিসকাউন্ট টাইপ</Label>

              <Select
                value={discountType}
                onValueChange={(val) => {
                  if (val) setDiscountType(val as "percentage" | "fixed");
                }}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="টাইপ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="percentage">Percentage (%)</SelectItem>
                  <SelectItem value="fixed">Fixed Amount (৳)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>ডিসকাউন্ট ভ্যালু</Label>
              <Input
                type="number"
                value={discountValue}
                onChange={(e) => setDiscountValue(e.target.value)}
                placeholder={discountType === "percentage" ? "10" : "200"}
                className="mt-1"
                required
              />
            </div>
          </div>

          <div>
            <Label>ন্যূনতম কেনাকাটা (৳) - ঐচ্ছিক</Label>
            <Input
              type="number"
              value={minPurchase}
              onChange={(e) => setMinPurchase(e.target.value)}
              placeholder="1000"
              className="mt-1"
            />
          </div>

          <div>
            <Label>মেয়াদ শেষের তারিখ (ঐচ্ছিক)</Label>
            <Input
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="mt-1"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              বাতিল
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {coupon ? "আপডেট করুন" : "তৈরি করুন"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}