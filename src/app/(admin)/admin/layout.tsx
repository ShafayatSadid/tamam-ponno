import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import AdminLayoutWrapper from "@/components/admin/AdminLayoutWrapper";

export const instant = false; // ✅ Instant validation বন্ধ

export default async function AdminLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  // সার্ভার সাইডে সেশন চেক
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const role = (session?.user as { role?: string })?.role;

  // অ্যাডমিন না হলে সরাসরি রিডাইরেক্ট
  if (!session || role !== "admin") {
    redirect("/");
  }

  // ভেরিফাই হলে UI রেন্ডার হবে
  return <AdminLayoutWrapper>{children}</AdminLayoutWrapper>;
}