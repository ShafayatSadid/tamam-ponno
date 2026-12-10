import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Search, Frown } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-6">
        {/* 404 Icon */}
        <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse" />
          <h1 className="relative text-6xl font-black text-primary/20 font-heading">404</h1>
          <Frown className="absolute w-12 h-12 text-primary/60" />
        </div>

        {/* Text */}
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground">
            পেজটি খুঁজে পাওয়া যায়নি!
          </h2>
          <p className="text-muted-foreground font-bangla text-sm md:text-base">
            দুঃখিত, আপনি যে পেজটি খুঁজছেন সেটি হয়তো সরানো হয়েছে অথবা লিংকটি ভুল।
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
          <Link href="/">
            <Button className="w-full sm:w-auto h-11 rounded-full px-6 gap-2">
              <Home className="w-4 h-4" /> হোমপেজে ফিরুন
            </Button>
          </Link>
          <Link href="/products">
            <Button variant="outline" className="w-full sm:w-auto h-11 rounded-full px-6 gap-2">
              <Search className="w-4 h-4" /> প্রোডাক্ট খুঁজুন
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}