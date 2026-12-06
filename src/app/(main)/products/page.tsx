import React, { Suspense } from "react";
import { getProducts } from "@/lib/api/productApi";
import { Product, ProductQueryParams } from "@/types/product";
import ProductFilters from "@/components/product/ProductFilters";
import ProductSort from "@/components/product/ProductSort";
import ProductGrid from "@/components/product/ProductGrid";
import ProductPagination from "@/components/product/ProductPagination";
import ProductSearch from "@/components/product/ProductSearch"; // ✅ নতুন ইমপোর্ট

// ১. মেইন পেজ
export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <div className="container mx-auto px-4 md:px-8 py-10 min-h-screen">
      <Suspense fallback={<ProductsSkeleton />}>
        <ProductsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

// ২. ইনার কম্পোনেন্ট
async function ProductsContent({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await searchParams || {};

  const category = resolvedParams.category as string | undefined;
  const minPrice = resolvedParams.minPrice as string | undefined;
  const maxPrice = resolvedParams.maxPrice as string | undefined;
  const sort = resolvedParams.sort as string | undefined;
  const search = resolvedParams.search as string | undefined;
  const page = Number(resolvedParams.page) || 1;

  let products: Product[] = [];
  let error: string | null = null;
  
  try {
    const queryParams: ProductQueryParams = {};
    if (category) queryParams.category = category;
    if (minPrice) queryParams.minPrice = Number(minPrice);
    if (maxPrice) queryParams.maxPrice = Number(maxPrice);
    if (sort) queryParams.sort = sort;
    if (search) queryParams.search = search;

    products = await getProducts(queryParams);
  } catch (err: any) {
    console.error("Failed to fetch products:", err);
    error = err.message || "প্রোডাক্ট লোড করতে সমস্যা হয়েছে";
  }

  const itemsPerPage = 8;
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const paginatedProducts = products.slice(startIndex, startIndex + itemsPerPage);

  return (
    <>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground capitalize">
          {category ? category : "All Products"}
        </h1>
        <p className="text-muted-foreground mt-2 text-sm">
          {products.length}টি পণ্য পাওয়া গেছে
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Sidebar - Desktop Filters */}
        <aside className="hidden md:block w-1/4">
          <Suspense fallback={<div className="h-64 bg-secondary/20 rounded-lg animate-pulse" />}>
            <ProductFilters />
          </Suspense>
        </aside>

        {/* Right Side - Products */}
        <div className="w-full md:w-3/4">
          
          {/* ✅ সার্চ বার এবং সর্টিং বারের কন্টেইনার */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-border/40">
            
            {/* Mobile Filter (শুধু মোবাইলে দেখাবে) */}
            <div className="md:hidden">
              <Suspense fallback={<div className="w-24 h-9 bg-secondary/20 rounded-md animate-pulse" />}>
                <ProductFilters isMobile />
              </Suspense>
            </div>

            {/* সার্চ বার (Products Page-এর জন্য) */}
            <div className="w-full sm:w-auto flex-1 sm:max-w-md">
              <Suspense fallback={<div className="w-full h-10 bg-secondary/20 rounded-full animate-pulse" />}>
                <ProductSearch />
              </Suspense>
            </div>

            {/* সর্টিং */}
            <div className="w-full sm:w-auto flex justify-end">
              <Suspense fallback={<div className="w-[180px] h-10 bg-secondary/20 rounded-md animate-pulse" />}>
                <ProductSort />
              </Suspense>
            </div>
          </div>

          {/* Product Grid */}
          {error ? (
            <p className="text-destructive">{error}</p>
          ) : paginatedProducts.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              দুঃখিত, কোনো পণ্য পাওয়া যায়নি।
            </div>
          ) : (
            <ProductGrid products={paginatedProducts} />
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12">
              <Suspense fallback={<div className="h-10 w-full bg-secondary/20 rounded-md animate-pulse" />}>
                <ProductPagination totalPages={totalPages} currentPage={page} />
              </Suspense>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ৩. সুন্দর একটি লোডিং স্কেলেটন (Suspense Fallback)
function ProductsSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="mb-8">
        <div className="h-9 w-1/3 bg-secondary/40 rounded-md mb-4" />
        <div className="h-4 w-1/4 bg-secondary/40 rounded-md" />
      </div>
      <div className="flex flex-col md:flex-row gap-8">
        <div className="hidden md:block w-1/4 h-96 bg-secondary/40 rounded-lg" />
        <div className="w-full md:w-3/4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="flex flex-col gap-4">
              <div className="aspect-[3/4] bg-secondary/40 rounded-md w-full" />
              <div className="h-4 bg-secondary/40 rounded w-3/4 mx-auto" />
              <div className="h-4 bg-secondary/40 rounded w-1/2 mx-auto" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}