// src/lib/api/categoryApi.ts

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// ক্যাটাগরির টাইপ ডেফিনিশন
export interface Category {
  _id: string;
  name: string;
  nameBn: string;
  slug: string;
  image: string;
  description?: string;
  createdAt: string;
}

// নতুন ক্যাটাগরি তৈরি বা আপডেট করার সময় যে ফিল্ডগুলো পাঠানো যাবে
export type CategoryInput = {
  name: string;
  nameBn: string;
  slug: string;
  image?: string;
  description?: string;
};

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

// ১. সব ক্যাটাগরি আনা (পাবলিক)
export async function getCategories(): Promise<Category[]> {
  return fetcher<Category[]>("/categories", {
    next: { revalidate: 3600 },
  });
}

// ২. একটি নির্দিষ্ট ক্যাটাগরি আনা (slug দিয়ে)
export async function getCategoryBySlug(slug: string): Promise<Category> {
  return fetcher<Category>(`/categories/${slug}`, {
    next: { revalidate: 3600 },
  });
}

// ৩. নতুন ক্যাটাগরি তৈরি করা (Admin only)
export async function createCategory(
  categoryData: CategoryInput,
  token: string
): Promise<{ message: string; category: Category }> {
  return fetcher<{ message: string; category: Category }>("/categories", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(categoryData),
  });
}

// ৪. ক্যাটাগরি আপডেট করা (Admin only)
export async function updateCategory(
  id: string,
  updateData: Partial<CategoryInput>,
  token: string
): Promise<{ message: string; category: Category }> {
  return fetcher<{ message: string; category: Category }>(`/categories/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updateData),
  });
}

// ৫. ক্যাটাগরি ডিলিট করা (Admin only)
export async function deleteCategory(
  id: string,
  token: string
): Promise<{ message: string; deletedId: string }> {
  return fetcher<{ message: string; deletedId: string }>(`/categories/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}