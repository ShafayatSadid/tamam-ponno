// src/lib/api/adminApi.ts
import { authClient } from "@/lib/auth-client";
import { Product } from "@/types/product";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// সাধারণ ফেচ (টোকেন ছাড়া)
 export async function publicFetcher<T>(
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

  const contentType = response.headers.get("content-type");
  let data;
  if (contentType && contentType.includes("application/json")) {
    data = await response.json();
  } else {
    const text = await response.text();
    throw new Error(text || `Server error: ${response.status}`);
  }

  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data as T;
}

// ✅ অথেনটিকেটেড ফেচ (টোকেনসহ) - আপনার আগের প্রজেক্টের মতো
async function fetchWithAuth<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  // Better Auth থেকে টোকেন নেওয়া
  const { data } = await authClient.token();
  
  if (!data?.token) {
    throw new Error("No auth token found. Please log in as admin.");
  }

  const url = `${BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.token}`,
      ...options.headers,
    },
  });

  const contentType = response.headers.get("content-type");
  let responseData;
  if (contentType && contentType.includes("application/json")) {
    responseData = await response.json();
  } else {
    const text = await response.text();
    throw new Error(text || `Server error: ${response.status}`);
  }

  if (!response.ok) {
    throw new Error(responseData.message || "Request failed");
  }
  return responseData as T;
}

// ─────────────────────────────────────────────────────────────
// Admin Stats Types & API
// ─────────────────────────────────────────────────────────────
export interface AdminStats {
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  totalProducts: number;
  totalCategories: number;
  totalCustomers: number;
  totalRevenue: number;
  pendingReviews: number;
  lowStockProducts: Array<{
    _id: string;
    name: string;
    slug: string;
    stock: number;
    images: string[];
  }>;
  recentOrders: Array<{
    _id: string;
    orderNumber: string;
    customer: { name: string; phone: string };
    total: number;
    orderStatus: string;
    createdAt: string;
  }>;
}

// ✅ টোকেন আর প্যারামিটার হিসেবে পাঠাতে হবে না, ফাংশনের ভেতরেই নিবে
export async function getAdminStats(): Promise<AdminStats> {
  return fetchWithAuth<AdminStats>("/admin/stats");
}

export async function getAdminProducts(): Promise<Product[]> {
  // আপনার ব্যাকএন্ডে /products রুটটাই সব প্রোডাক্ট দেয়
  return fetchWithAuth<Product[]>("/products");
}

export async function deleteAdminProduct(id: string) {
  return fetchWithAuth<{ message: string; deletedId: string }>(`/products/${id}`, {
    method: "DELETE",
  });
}

export async function createProduct(data: any) {
  return fetchWithAuth("/products", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// ... আগের কোডগুলো

export async function getProductById(idOrSlug: string): Promise<Product> {
  // আপনার ব্যাকএন্ডে /products/:slug রুট আছে, তাই সেটাই ব্যবহার করুন
  return fetchWithAuth<Product>(`/products/${idOrSlug}`); 
}

export async function updateProduct(id: string, data: any) {
  return fetchWithAuth(`/products/${id}`, {
    method: "PATCH", // আপনার ব্যাকএন্ডে PATCH বা PUT যেটা আছে
    body: JSON.stringify(data),
  });
}


// ─────────────────────────────────────────────────────────────
// Category API
// ─────────────────────────────────────────────────────────────
import { Category } from "@/lib/api/categoryApi"; // ইমপোর্ট করুন

export async function createCategory(data: any) {
  return fetchWithAuth("/categories", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateCategory(id: string, data: any) {
  return fetchWithAuth(`/categories/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteCategory(id: string) {
  return fetchWithAuth(`/categories/${id}`, {
    method: "DELETE",
  });
}

// ─────────────────────────────────────────────────────────────
// Coupon API
// ─────────────────────────────────────────────────────────────

export interface Coupon {
  _id: string;
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minPurchase: number;
  expiryDate: string | null;
  isActive: boolean;
  createdAt: string;
}

export async function getAdminCoupons(): Promise<Coupon[]> {
  return fetchWithAuth<Coupon[]>("/admin/coupons");
}

export async function createCoupon(data: any) {
  return fetchWithAuth("/admin/coupons", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateCoupon(id: string, data: any) {
  return fetchWithAuth(`/admin/coupons/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteCoupon(id: string) {
  return fetchWithAuth(`/admin/coupons/${id}`, {
    method: "DELETE",
  });
}

export interface CustomerReview {
  _id: string;
  name: string;
  profession: string;
  review: string;
  rating: number;
  image: string;
  isApproved: boolean;
  createdAt: string;
}

export async function getAdminReviews(): Promise<CustomerReview[]> {
  const data = await fetchWithAuth<any>("/admin/reviews");
  
  // যদি রেসপন্স { reviews: [...] } ফরম্যাটে আসে
  if (data && Array.isArray(data.reviews)) {
    return data.reviews;
  }
  
  // যদি সরাসরি অ্যারে আসে
  if (Array.isArray(data)) {
    return data;
  }
  
  // কোনো কিছু না পেলে খালি অ্যারে
  return [];
}

export async function updateReview(id: string, data: any) {
  return fetchWithAuth(`/admin/reviews/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteReview(id: string) {
  return fetchWithAuth(`/admin/reviews/${id}`, {
    method: "DELETE",
  });
}

// src/lib/api/adminApi.ts-এ যোগ করুন
export async function validateCoupon(code: string, cartTotal: number) {
  return publicFetcher<{
    message: string;
    coupon: {
      code: string;
      discountType: string;
      discountValue: number;
      discountAmount: number;
    };
  }>("/coupons/validate", {
    method: "POST",
    body: JSON.stringify({ code, cartTotal }),
  });
}


// ─────────────────────────────────────────────────────────────
// Order Management API
// ─────────────────────────────────────────────────────────────

export interface OrderItem {
  productId: string;
  slug: string;
  name: string;
  variant: { size: string; label: string } | null;
  price: number;
  qty: number;
  lineTotal: number;
  image: string;
}

export interface Order {
  _id: string;
  orderNumber: string;
  user: string | null;
  customer: {
    name: string;
    phone: string;
    email: string | null;
    address: {
      division: string;
      district: string;
      area: string;
      fullAddress: string;
    };
  };
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  discount: number;
  couponCode: string | null;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  paymentInfo: { transactionId: string; lastFourDigits: string } | null;
  orderStatus: string;
  adminNote: string;
  steadfast: {
    consignmentId: string | null;
    trackingCode: string | null;
    sentAt: string | null;
  };
  emailSent?: boolean;
  createdAt: string;
  updatedAt: string;
}

export async function getAdminOrders(): Promise<Order[]> {
  // ব্যাকএন্ড থেকে পেজিনেশন ছাড়া সব অর্ডার আনছি
  const data = await fetchWithAuth<{ orders: Order[]; total: number }>("/orders");
  // ব্যাকএন্ড রেসপন্স ফরম্যাট অনুযায়ী ডাটা রিটার্ন
  return data.orders || (data as any);
}

export async function getOrderById(id: string): Promise<Order> {
  return fetchWithAuth<Order>(`/orders/${id}`);
}

export async function updateOrderStatus(id: string, data: any) {
  return fetchWithAuth(`/orders/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function sendOrderToSteadfast(id: string) {
  return fetchWithAuth(`/orders/${id}/send-steadfast`, {
    method: "POST",
  });
}