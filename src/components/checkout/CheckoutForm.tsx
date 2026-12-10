"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { divisions } from "@/lib/bd-locations";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { toast } from "sonner";

interface CheckoutFormData {
  name: string;
  phone: string;
  email: string;
  area: string;
  fullAddress: string;
  note: string;
  transactionId: string;
  lastFourDigits: string;
}

const INITIAL_FORM: CheckoutFormData = {
  name: "",
  phone: "",
  email: "",
  area: "",
  fullAddress: "",
  note: "",
  transactionId: "",
  lastFourDigits: "",
};

export default function CheckoutForm({ 
  onSubmit, 
  submitting,
  onLocationChange 
}: { 
  onSubmit: (data: any) => void; 
  submitting: boolean;
  onLocationChange?: (division: string, district: string) => void;
}) {
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [division, setDivision] = useState("");
  const [district, setDistrict] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  
  const [formData, setFormData] = useLocalStorage<CheckoutFormData>("tamam_checkout_form", INITIAL_FORM);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const availableDistricts = division
    ? divisions.find((d) => d.value === division)?.districts || []
    : [];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDivisionChange = (val: string | null) => {
    if (!val) return;
    setDivision(val);
    setDistrict("");
    if (onLocationChange) onLocationChange(val, "");
  };

  const handleDistrictChange = (val: string | null) => {
    if (!val) return;
    setDistrict(val);
    if (onLocationChange) onLocationChange(division, val);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ কঠোর ভ্যালিডেশন
    if (!formData.name.trim()) {
      toast.error("অনুগ্রহ করে আপনার নাম লিখুন!");
      return;
    }
    if (!formData.phone.trim()) {
      toast.error("অনুগ্রহ করে মোবাইল নাম্বার লিখুন!");
      return;
    }
    if (!division) {
      toast.error("অনুগ্রহ করে বিভাগ নির্বাচন করুন!");
      return;
    }
    if (!district) {
      toast.error("অনুগ্রহ করে জেলা নির্বাচন করুন!");
      return;
    }
    if (!formData.area.trim()) {
      toast.error("অনুগ্রহ করে এলাকা / থানা লিখুন!");
      return;
    }
    if (!formData.fullAddress.trim()) {
      toast.error("অনুগ্রহ করে সম্পূর্ণ ঠিকানা লিখুন!");
      return;
    }

    // ✅ ম্যানুয়াল পেমেন্ট ভ্যালিডেশন
    if (paymentMethod === "MANUAL") {
      if (!formData.transactionId.trim() && !formData.lastFourDigits.trim()) {
        toast.error("বিকাশ/নগদের জন্য ট্রানজেকশন আইডি অথবা শেষ ৪ ডিজিট দিন!");
        return;
      }
    }

    const payload = {
      customer: {
        name: formData.name,
        phone: formData.phone,
        email: formData.email || null,
        address: {
          division,
          district,
          area: formData.area,
          fullAddress: formData.fullAddress,
        }
      },
      paymentMethod,
      paymentInfo: paymentMethod !== "COD" ? {
        transactionId: formData.transactionId,
        lastFourDigits: formData.lastFourDigits,
      } : null,
      note: formData.note,
    };
    onSubmit(payload);
  };

  if (!isMounted) {
    return (
      <div className="h-[600px] flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading form...</div>
      </div>
    );
  }

  return (
    // ✅ noValidate যোগ করা হলো
    <form noValidate id="checkout-form" onSubmit={handleFormSubmit} className="space-y-8 bg-background border border-border/50 p-6 md:p-8 rounded-xl shadow-sm">
      
      {/* গ্রাহকের তথ্য */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold font-heading">গ্রাহকের তথ্য</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>নাম *</Label>
            {/* ✅ required সরানো হলো */}
            <Input name="name" value={formData.name} onChange={handleChange} className="mt-1" />
          </div>
          <div>
            <Label>মোবাইল নাম্বার *</Label>
            <Input name="phone" type="tel" value={formData.phone} onChange={handleChange} className="mt-1" />
          </div>
          <div className="md:col-span-2">
            <Label>ইমেইল (ঐচ্ছিক)</Label>
            <Input name="email" type="email" value={formData.email} onChange={handleChange} className="mt-1" />
          </div>
        </div>
      </div>

      {/* ঠিকানা */}
      <div className="space-y-4 border-t pt-6">
        <h2 className="text-xl font-bold font-heading">ডেলিভারি ঠিকানা</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>বিভাগ *</Label>
            <Select value={division} onValueChange={handleDivisionChange}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="বিভাগ নির্বাচন করুন" />
              </SelectTrigger>
              <SelectContent>
                {divisions.map((d) => (
                  <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>জেলা *</Label>
            <Select value={district} onValueChange={handleDistrictChange} disabled={!division}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder={division ? "জেলা নির্বাচন করুন" : "আগে বিভাগ নির্বাচন করুন"} />
              </SelectTrigger>
              <SelectContent>
                {availableDistricts.map((d) => (
                  <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label>এলাকা / থানা *</Label>
          <Input name="area" value={formData.area} onChange={handleChange} className="mt-1" />
        </div>
        
        <div>
          <Label>সম্পূর্ণ ঠিকানা *</Label>
          <Textarea name="fullAddress" value={formData.fullAddress} onChange={handleChange} className="mt-1 min-h-[100px]" />
        </div>
      </div>

      {/* পেমেন্ট মেথড */}
      <div className="space-y-4 border-t pt-6">
        <h2 className="text-xl font-bold font-heading">পেমেন্ট পদ্ধতি</h2>
        <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`border p-4 rounded-lg flex items-start gap-3 ${paymentMethod === "COD" ? "border-primary bg-primary/5" : ""}`}>
            <RadioGroupItem value="COD" id="cod" />
            <Label htmlFor="cod" className="cursor-pointer">
              <span className="font-semibold block">ক্যাশ অন ডেলিভারি</span>
              <span className="text-xs text-muted-foreground">পণ্য হাতে পেয়ে টাকা দিন</span>
            </Label>
          </div>
          <div className={`border p-4 rounded-lg flex items-start gap-3 ${paymentMethod === "MANUAL" ? "border-primary bg-primary/5" : ""}`}>
            <RadioGroupItem value="MANUAL" id="manual" />
            <Label htmlFor="manual" className="cursor-pointer">
              <span className="font-semibold block">বিকাশ / নগদ</span>
              <span className="text-xs text-muted-foreground">অ্যাডভান্স পেমেন্ট করুন</span>
            </Label>
          </div>
        </RadioGroup>

        {paymentMethod === "MANUAL" && (
          <div className="bg-secondary/10 p-5 rounded-lg mt-4 space-y-4 border border-border/50">
            <div className="text-sm">
              <p className="font-semibold mb-1">নির্দেশনা:</p>
              <p>বিকাশ (017XXXXXXXX) বা নগদ (017XXXXXXXX) নাম্বারে সেন্ড মানি করুন।</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>ট্রানজেকশন আইডি (TrxID)</Label>
                <Input name="transactionId" value={formData.transactionId} onChange={handleChange} placeholder="TrxID" className="mt-1" />
              </div>
              <div>
                <Label>যে নাম্বার থেকে পাঠিয়েছেন (শেষ ৪ ডিজিট)</Label>
                <Input name="lastFourDigits" value={formData.lastFourDigits} onChange={handleChange} placeholder="XXXX" maxLength={4} className="mt-1" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* নোট */}
      <div className="border-t pt-6">
        <Label>বিশেষ নির্দেশনা (ঐচ্ছিক)</Label>
        <Textarea name="note" value={formData.note} onChange={handleChange} placeholder="যেমন: বিকেলে কল করবেন..." className="mt-1" />
      </div>
    </form>
  );
}