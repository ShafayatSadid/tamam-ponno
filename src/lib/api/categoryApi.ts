// src/lib/api/categoryApi.ts

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// ক্যাটাগরির টাইপ ডেফিনিশন
export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  description?: string;
  createdAt: string;
}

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
    next: { revalidate: 3600 }, // ক্যাটাগরি সাধারণত ঘন ঘন পরিবর্তন হয় না, তাই ১ ঘণ্টা ক্যাশ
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
  categoryData: Partial<Category>,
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
  updateData: Partial<Category>,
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