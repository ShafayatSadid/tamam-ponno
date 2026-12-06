import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductBySlug, getProducts } from "@/lib/api/productApi";
import { Product } from "@/types/product";
import ProductImageGallery from "@/components/product/details/ProductImageGallery";
import ProductInfo from "@/components/product/details/ProductInfo";
import ProductTabs from "@/components/product/details/ProductTabs";
import RelatedProducts from "@/components/product/details/RelatedProducts";
import { IoChevronForward } from "react-icons/io5";

// ১. মেইন পেজ (এখানে params নেই, শুধু Suspense)
export default function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="container mx-auto px-4 md:px-8 py-8 md:py-12 min-h-screen">
      <Suspense fallback={<ProductSkeleton />}>
        {/* ✅ params প্রপ্স হিসেবে পাঠানো হলো */}
        <ProductContent params={params} />
      </Suspense>
    </div>
  );
}

// ২. ইনার কম্পোনেন্ট (এখানে params await হবে)
async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  let product: Product | null = null;
  let relatedProducts: Product[] = [];

  try {
    product = await getProductBySlug(slug);
    if (!product) notFound();

    if (product.category) {
      const allProducts = await getProducts({ category: product.category });
      relatedProducts = allProducts
        .filter((p) => p.slug !== product?.slug)
        .slice(0, 8);
    }
  } catch (error) {
    console.error("Error fetching product:", error);
    notFound();
  }

  return (
    <>
      {/* Breadcrumb */}
      <nav className="flex items-center flex-wrap gap-2 text-xs text-muted-foreground mb-6 md:mb-8 font-bangla">
        <Link href="/" className="hover:text-primary transition-colors">হোম</Link>
        <IoChevronForward className="w-3 h-3" />
        <Link href="/products" className="hover:text-primary transition-colors">সব পণ্য</Link>
        {product.category && (
          <>
            <IoChevronForward className="w-3 h-3" />
            <Link href={`/products?category=${product.category}`} className="hover:text-primary transition-colors capitalize">
              {product.category}
            </Link>
          </>
        )}
        <IoChevronForward className="w-3 h-3" />
        <span className="text-foreground font-semibold line-clamp-1">{product.name}</span>
      </nav>

      {/* Top Section: Image + Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 mb-12 md:mb-16">
        <ProductImageGallery images={product.images || []} alt={product.name} />
        <ProductInfo product={product} />
      </div>

      {/* Middle Section: Tabs */}
      <ProductTabs description={product.description} />

      {/* Bottom Section: Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16 pt-8 border-t border-border/40">
          <RelatedProducts products={relatedProducts} />
        </div>
      )}
    </>
  );
}

// ৩. লোডিং স্কেলেটন (Suspense Fallback)
function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      {/* Breadcrumb Skeleton */}
      <div className="h-4 w-1/3 bg-secondary/40 rounded-md mb-8" />
      
      {/* Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
        <div className="aspect-square bg-secondary/40 rounded-xl w-full" />
        <div className="flex flex-col gap-4">
          <div className="h-6 w-1/4 bg-secondary/40 rounded-md" />
          <div className="h-10 w-3/4 bg-secondary/40 rounded-md" />
          <div className="h-8 w-1/3 bg-secondary/40 rounded-md" />
          <div className="h-24 w-full bg-secondary/40 rounded-md mt-4" />
          <div className="h-12 w-full bg-secondary/40 rounded-full mt-4" />
          <div className="h-12 w-full bg-secondary/40 rounded-full" />
        </div>
      </div>
    </div>
  );
}