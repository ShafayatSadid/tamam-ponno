"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getAdminReviews, deleteReview, updateReview, CustomerReview } from "@/lib/api/adminApi";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Trash2, Loader2, MessageSquare, CheckCircle, XCircle } from "lucide-react";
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

export default function AdminReviewsPage() {
    const [reviews, setReviews] = useState<CustomerReview[]>([]);
    const [loading, setLoading] = useState(true);

    const loadReviews = async () => {
        try {
            setLoading(true);
            const data = await getAdminReviews();
            setReviews(data);
        } catch (error: any) {
            toast.error(error.message || "রিভিউ লোড করতে সমস্যা হয়েছে");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadReviews();
    }, []);

    const handleDelete = async (id: string) => {
        try {
            await deleteReview(id);
            toast.success("রিভিউ ডিলিট হয়েছে");
            setReviews((prev) => prev.filter((r) => r._id !== id));
        } catch (error: any) {
            toast.error(error.message || "ডিলিট করা যায়নি");
        }
    };

    const toggleApprove = async (review: CustomerReview) => {
        try {
            await updateReview(review._id, { isApproved: !review.isApproved });
            toast.success(review.isApproved ? "রিভিউ Unapprove করা হয়েছে" : "রিভিউ Approve করা হয়েছে");
            loadReviews();
        } catch (error: any) {
            toast.error(error.message || "স্ট্যাটাস আপডেট করা যায়নি");
        }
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
            <div className="mb-6">
                <h1 className="text-2xl font-bold font-heading">Customer Reviews</h1>
                <p className="text-sm text-muted-foreground mt-1">
                    মোট {reviews.length}টি রিভিউ
                </p>
            </div>

            {/* Empty State */}
            {reviews.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-[50vh] bg-secondary/10 rounded-xl border border-border/50">
                    <MessageSquare className="w-12 h-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground font-medium">কোনো রিভিউ পাওয়া যায়নি।</p>
                </div>
            ) : (
                /* Review Grid */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {reviews.map((review) => (
                        <div
                            key={review._id}
                            className="bg-background border border-border/60 rounded-xl p-5 shadow-sm flex flex-col"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <Badge variant={review.isApproved ? "default" : "secondary"}>
                                    {review.isApproved ? "Approved" : "Pending"}
                                </Badge>
                                <div className="flex gap-0.5">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            className={`w-3.5 h-3.5 ${star <= review.rating ? "fill-accent text-accent" : "text-muted-foreground"}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1 italic">
                                "{review.review}"
                            </p>

                            <div className="flex items-center gap-3 pt-3 border-t border-border/40 mb-4">
                                {review.image ? (
                                    <div className="w-10 h-10 rounded-full overflow-hidden relative border">
                                        <Image src={review.image} alt={review.name} fill className="object-cover" />
                                    </div>
                                ) : (
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                        {review.name.charAt(0).toUpperCase()}
                                    </div>
                                )}
                                <div>
                                    <p className="text-sm font-semibold leading-none">{review.name}</p>
                                    <p className="text-xs text-muted-foreground mt-1">{review.profession}</p>
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-3 border-t border-border/40 mt-auto">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => toggleApprove(review)}
                                    className={review.isApproved ? "text-orange-600" : "text-green-600"}
                                >
                                    {review.isApproved ? "Unapprove" : "Approve"}
                                </Button>

                                <AlertDialog>
                                    <AlertDialogTrigger
                                        render={
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        }
                                    />
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>রিভিউটি ডিলিট করবেন?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                "{review.name}" এর রিভিউটি স্থায়ীভাবে ডিলিট হয়ে যাবে।
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>বাতিল</AlertDialogCancel>
                                            <AlertDialogAction
                                                onClick={() => handleDelete(review._id)}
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
            )}
        </div>
    );
}