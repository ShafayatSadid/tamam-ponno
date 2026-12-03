// src/types/product.ts

export interface ProductVariant {
  size: string;
  stock: number;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  oldPrice: number | null;
  stock: number;
  variants: ProductVariant[];
  images: string[];
  description: string;
  rating: number;
  ratingCount: number;
  featured: boolean;
  newArrival: boolean;
  bestSeller: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductQueryParams {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  search?: string;
  featured?: string;
  newArrival?: string;
  bestSeller?: string;
}