import React from "react";
import { getProducts } from "@/lib/api/productApi";
import ProductFilters from "@/components/product/ProductFilters";
import ProductGrid from "@/components/product/ProductGrid";
import ProductSort from "@/components/product/ProductSort";
import ProductPagination from "@/components/product/ProductPagination";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  // URL থেকে ফিল্টার প্যারামিটারগুলো নেওয়া
  const category = searchParams.category as string | undefined;
  const minPrice = searchParams.minPrice as string | undefined;
  const maxPrice = searchParams.maxPrice as string | undefined;
  const sort = searchParams.sort as string | undefined;
  const search = searchParams.search as string | undefined;
  const page = Number(searchParams.page) || 1;

  // API থেকে ডাটা ফেচ করা
  let products = [];
  let error = null;
  try {
    products = await getProducts({ category, minPrice, maxPrice, sort, search });
  } catch (err: any) {
    error = err.message;
  }

  // পেজিনেশন লজিক (প্রতি পেজে ৮টি প্রোডাক্ট)
  const itemsPerPage = 8;
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const paginatedProducts = products.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="container mx-auto px-4 md:px-8 py-10 min-h-screen">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground capitalize">
          {category ? category : "All Products"}
        </h1>
        <p className="text-muted-foreground mt-2 text-sm">
          {products.length}টি পণ্য পাওয়া গেছে
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Sidebar - Desktop Filters */}
        <aside className="hidden md:block w-1/4">
          <ProductFilters />
        </aside>

        {/* Right Side - Products */}
        <div className="w-full md:w-3/4">
          {/* Top Bar (Mobile Filter + Sorting) */}
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-border/40">
            <div className="md:hidden">
              <ProductFilters isMobile />
            </div>
            <div className="ml-auto">
              <ProductSort />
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
              <ProductPagination totalPages={totalPages} currentPage={page} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}