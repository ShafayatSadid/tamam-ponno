// src/lib/api/productApi.ts
import { Product, ProductQueryParams } from "@/types/product";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// সাধারণ ফেচ রিকোয়েস্ট হ্যান্ডলার
async function fetcher<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "কিছু একটা ভুল হয়েছে!");
  }

  return data as T;
}

// ১. সব প্রোডাক্ট আনা (ফিল্টার, সার্চ, সর্টিং সহ)
export async function getProducts(
  queryParams: ProductQueryParams = {}
): Promise<Product[]> {
  // URLSearchParams-এ পাঠানোর আগে ভ্যালুগুলোকে স্ট্রিং-এ কনভার্ট করা হচ্ছে
  const params = new URLSearchParams();
  
  Object.entries(queryParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, String(value));
    }
  });

  const queryString = params.toString();
  const endpoint = `/products${queryString ? `?${queryString}` : ""}`;

  return fetcher<Product[]>(endpoint, {
    next: { revalidate: 60 },
  });
}

// ২. একটি নির্দিষ্ট প্রোডাক্ট আনা (slug দিয়ে)
export async function getProductBySlug(slug: string): Promise<Product> {
  return fetcher<Product>(`/products/${slug}`, {
    next: { revalidate: 60 },
  });
}

// ৩. নতুন প্রোডাক্ট তৈরি করা (Admin only)
export async function createProduct(
  productData: Partial<Product>,
  token: string
): Promise<{ message: string; product: Product }> {
  return fetcher<{ message: string; product: Product }>("/products", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(productData),
  });
}

// ৪. প্রোডাক্ট আপডেট করা (Admin only)
export async function updateProduct(
  id: string,
  updateData: Partial<Product>,
  token: string
): Promise<{ message: string; product: Product }> {
  return fetcher<{ message: string; product: Product }>(`/products/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updateData),
  });
}

// ৫. প্রোডাক্ট ডিলিট করা (Admin only)
export async function deleteProduct(
  id: string,
  token: string
): Promise<{ message: string; deletedId: string }> {
  return fetcher<{ message: string; deletedId: string }>(`/products/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}