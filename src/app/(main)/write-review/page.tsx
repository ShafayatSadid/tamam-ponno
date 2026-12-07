"use client";

import { useState, Suspense } from "react"; // ✅ Suspense ইমপোর্ট করা হলো
import { CldUploadButton } from "next-cloudinary";
import Image from "next/image";
import { toast } from "sonner";
import { Star, Upload, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { publicFetcher } from "@/lib/api/adminApi";

export default function WriteReviewPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [profession, setProfession] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);
  const [image, setImage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUploadSuccess = (result: any) => {
    if (result?.event === "success") {
      setImage(result.info.secure_url);
      toast.success("ছবি আপলোড হয়েছে");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !review) {
      toast.error("নাম এবং রিভিউ আবশ্যক");
      return;
    }

    try {
      setIsSubmitting(true);
      await publicFetcher("/reviews", {
        method: "POST",
        body: JSON.stringify({ name, profession, review, rating, image }),
      });
      
      toast.success("ধন্যবাদ! আপনার রিভিউটি যাচাইয়ের পর প্রকাশ করা হবে।");
      router.push("/");
    } catch (error: any) {
      toast.error(error.message || "রিভিউ সাবমিট করতে সমস্যা হয়েছে");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl min-h-[80vh]">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold font-heading mb-2">Share Your Experience</h1>
        <p className="text-muted-foreground font-bangla">আপনার মূল্যবান মতামত আমাদের কাছে গুরুত্বপূর্ণ</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-background border border-border/50 rounded-xl p-6 md:p-8 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>আপনার নাম *</Label>
            <Input 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="Fariha Akter" 
              className="mt-2" 
              required
            />
          </div>
          <div>
            <Label>পেশা (ঐচ্ছিক)</Label>
            <Input 
              value={profession} 
              onChange={(e) => setProfession(e.target.value)} 
              placeholder="Entrepreneur" 
              className="mt-2" 
            />
          </div>
        </div>

        {/* Rating */}
        <div>
          <Label>রেটিং দিন *</Label>
          <div className="flex gap-2 mt-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="focus:outline-none"
              >
                <Star 
                  className={`w-8 h-8 ${star <= rating ? "fill-accent text-accent" : "text-muted-foreground"}`} 
                />
              </button>
            ))}
          </div>
        </div>

        {/* Review Text */}
        <div>
          <Label>আপনার মতামত *</Label>
          <Textarea 
            value={review} 
            onChange={(e) => setReview(e.target.value)} 
            placeholder="আমি তামাম পণ্য থেকে যে পাঞ্জাবিটি কিনেছি তার কোয়ালিটি খুব ভালো..." 
            className="mt-2 min-h-[120px]"
            required
          />
        </div>

        {/* Image Upload */}
        <div>
          <Label>প্রোফাইল ছবি (ঐচ্ছিক)</Label>
          <div className="mt-2 flex items-center gap-4">
            {image ? (
              <div className="relative w-16 h-16 rounded-full overflow-hidden border">
                <Image src={image} alt="Profile" fill className="object-cover" />
                <button 
                  type="button"
                  onClick={() => setImage("")}
                  className="absolute top-0 right-0 bg-black/50 text-white p-1 rounded-full"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              // ✅ CldUploadButton-কে Suspense দিয়ে মুড়ে দেওয়া হলো
              <Suspense fallback={
                <div className="flex items-center justify-center w-16 h-16 rounded-full border-2 border-dashed border-border text-muted-foreground">
                  <Upload className="w-5 h-5" />
                </div>
              }>
                <CldUploadButton
                  uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
                  onSuccess={handleUploadSuccess}
                  options={{
                    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
                    sources: ["local", "camera"],
                    maxFiles: 1,
                    maxFileSize: 2000000,
                    clientAllowedFormats: ["jpg", "jpeg", "png", "webp"],
                    folder: "tamam-ponno/reviews",
                  } as any}
                  className="flex items-center justify-center w-16 h-16 rounded-full border-2 border-dashed border-border hover:border-primary text-muted-foreground hover:text-primary transition"
                >
                  <Upload className="w-5 h-5" />
                </CldUploadButton>
              </Suspense>
            )}
            <p className="text-xs text-muted-foreground">আপনার ছবি যোগ করুন (সর্বোচ্চ ২MB)</p>
          </div>
        </div>

        <Button 
          type="submit" 
          disabled={isSubmitting} 
          className="w-full h-12 rounded-full text-base font-semibold"
        >
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          রিভিউ সাবমিট করুন
        </Button>
      </form>
    </div>
  );
}