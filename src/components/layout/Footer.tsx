// src/components/layout/Footer.tsx
import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { cacheLife } from "next/cache";

async function getCopyrightYear() {
    "use cache";
    cacheLife("max");
    return new Date().getFullYear();
}

export default async function Footer() {
    const year = await getCopyrightYear();

    return (
        <footer className="bg-primary text-primary-foreground pt-16 pb-8 w-full border-t border-primary/20">
            <div className="mx-auto w-full max-w-[1440px] px-4 md:px-8">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
                    {/* 1. Brand Info */}
                    <div className="flex flex-col gap-6">
                        <Link href="/" className="inline-block">
                            <Image
                                src="/white-logo.svg"
                                alt="Tamam Ponno"
                                width={160}
                                height={45}
                                className="w-auto h-10 object-contain"
                            />
                        </Link>
                        <p className="text-sm text-primary-foreground/70 font-bangla leading-relaxed max-w-xs">
                            প্রিমিয়াম কোয়ালিটির জুব্বা, পাঞ্জাবি ও বোরখা। ঐতিহ্যের ছোঁয়ায় আধুনিক ফ্যাশনের বিশ্বস্ত ঠিকানা।
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-black transition-colors">
                                <FaFacebookF className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-black transition-colors">
                                <FaInstagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-black transition-colors">
                                <FaYoutube className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-black transition-colors">
                                <FaTiktok className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* 2. Quick Links */}
                    <div>
                        <h3 className="text-lg font-heading font-semibold mb-5 tracking-wide">Quick Links</h3>
                        <ul className="flex flex-col gap-3 text-sm text-primary-foreground/70">
                            <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
                            <li><Link href="/products" className="hover:text-accent transition-colors">Shop All</Link></li>
                            <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
                            <li><Link href="/blog" className="hover:text-accent transition-colors">Blog</Link></li>
                            <li>
                                <Link href="/write-review" className="hover:text-accent transition-colors">
                                    Write a Review
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* 3. Customer Service */}
                    <div>
                        <h3 className="text-lg font-heading font-semibold mb-5 tracking-wide">Customer Service</h3>
                        <ul className="flex flex-col gap-3 text-sm text-primary-foreground/70">
                            <li><Link href="/track-order" className="hover:text-accent transition-colors">Track Your Order</Link></li>
                            <li><Link href="/delivery-info" className="hover:text-accent transition-colors">Delivery Information</Link></li>
                            <li><Link href="/return-policy" className="hover:text-accent transition-colors">Return & Exchange Policy</Link></li>
                            <li><Link href="/size-guide" className="hover:text-accent transition-colors">Size Guide</Link></li>
                            <li><Link href="/faq" className="hover:text-accent transition-colors">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* 4. Contact Info */}
                    <div>
                        <h3 className="text-lg font-heading font-semibold mb-5 tracking-wide">Contact Info</h3>
                        <ul className="flex flex-col gap-4 text-sm text-primary-foreground/70">
                            <li className="flex items-start gap-3">
                                <FiMapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                                <span>Sreepur, Magura,<br />Khulna, Bangladesh</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FiPhone className="w-5 h-5 text-accent shrink-0" />
                                <a href="tel:+8809638406538" className="hover:text-accent transition-colors">+8809638406538</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <FiMail className="w-5 h-5 text-accent shrink-0" />
                                <a href="mailto:tamamponno@gmail.com" className="hover:text-accent transition-colors">tamamponno@gmail.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-primary-foreground/50 text-center md:text-left">
                        &copy; {year} Tamam Ponno. All rights reserved.
                    </p>

                    {/* Developer Credit */}
                    <div className="flex items-center gap-1 text-xs text-primary-foreground/50">
                        <span>Design & Development by</span>
                        <a
                            href="https://shafayat-sadid.vercel.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent hover:underline font-medium"
                        >
                            Shafayat Hossain
                        </a>
                    </div>
                </div>

            </div>
        </footer>
    );
}