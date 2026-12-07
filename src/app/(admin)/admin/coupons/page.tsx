"use client";

import { useEffect, useState } from "react";
import { getAdminCoupons, deleteCoupon, updateCoupon, Coupon } from "@/lib/api/adminApi";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Loader2, TicketPercent } from "lucide-react";
import CouponFormModal from "@/components/admin/CouponFormModal";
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

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);

  const loadCoupons = async () => {
    try {
      setLoading(true);
      const data = await getAdminCoupons();
      setCoupons(data);
    } catch (error: any) {
      toast.error(error.message || "কুপন লোড করতে সমস্যা হয়েছে");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCoupons();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deleteCoupon(id);
      toast.success("কুপন ডিলিট হয়েছে");
      setCoupons((prev) => prev.filter((c) => c._id !== id));
    } catch (error: any) {
      toast.error(error.message || "ডিলিট করা যায়নি");
    }
  };

  const toggleStatus = async (coupon: Coupon) => {
    try {
      await updateCoupon(coupon._id, { isActive: !coupon.isActive });
      toast.success(coupon.isActive ? "কুপন নিষ্ক্রিয় করা হয়েছে" : "কুপন সক্রিয় করা হয়েছে");
      loadCoupons(); // রিফ্রেশ লিস্ট
    } catch (error: any) {
      toast.error(error.message || "স্ট্যাটাস আপডেট করা যায়নি");
    }
  };

  const openEditModal = (coupon: Coupon) => {
    setEditingCoupon(coupon);
    setIsModalOpen(true);
  };

  const openAddModal = () => {
    setEditingCoupon(null);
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
          <h1 className="text-2xl font-bold font-heading">Coupons</h1>
          <p className="text-sm text-muted-foreground mt-1">
            মোট {coupons.length}টি কুপন
          </p>
        </div>
        <Button onClick={openAddModal} className="rounded-full gap-2">
          <Plus className="w-4 h-4" />
          Add Coupon
        </Button>
      </div>

      {/* Empty State */}
      {coupons.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[50vh] bg-secondary/10 rounded-xl border border-border/50">
          <TicketPercent className="w-12 h-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground font-medium">কোনো কুপন পাওয়া যায়নি।</p>
          <Button onClick={openAddModal} variant="outline" className="mt-4">
            নতুন কুপন তৈরি করুন
          </Button>
        </div>
      ) : (
        /* Coupon Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {coupons.map((coupon) => (
            <div
              key={coupon._id}
              className="bg-background border border-border/60 rounded-xl p-5 shadow-sm relative"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-primary font-mono tracking-wider">
                    {coupon.code}
                  </h3>
                  <Badge variant={coupon.isActive ? "default" : "secondary"} className="mt-1">
                    {coupon.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-foreground">
                    {coupon.discountType === "percentage" 
                      ? `${coupon.discountValue}%` 
                      : `৳${coupon.discountValue}`}
                  </span>
                  <p className="text-xs text-muted-foreground">Discount</p>
                </div>
              </div>

              <div className="space-y-1 text-sm text-muted-foreground mb-4">
                <p>Min Purchase: ৳{coupon.minPurchase}</p>
                <p>
                  Expiry: {coupon.expiryDate 
                    ? new Date(coupon.expiryDate).toLocaleDateString() 
                    : "No Expiry"}
                </p>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-border/40">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => toggleStatus(coupon)}
                  className={coupon.isActive ? "text-orange-600" : "text-green-600"}
                >
                  {coupon.isActive ? "Deactivate" : "Activate"}
                </Button>
                
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-primary"
                    onClick={() => openEditModal(coupon)}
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
                          "{coupon.code}" কুপনটি স্থায়ীভাবে ডিলিট হয়ে যাবে।
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>বাতিল</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(coupon._id)}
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
          ))}
        </div>
      )}

      {/* Modal */}
      <CouponFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        coupon={editingCoupon}
        onSuccess={loadCoupons}
      />
    </div>
  );
}