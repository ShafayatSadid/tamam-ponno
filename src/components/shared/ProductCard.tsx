"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiShoppingBag } from "react-icons/fi";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group/card block flex flex-col h-full"
    >
      {/* Image Container with Blur & Cart Icon */}
      <div className="relative w-full aspect-[3/4] overflow-hidden rounded-md bg-secondary/20 mb-4 group/card">
        <Image
          src={product.images[0] || "/images/placeholder.jpg"}
          alt={product.name}
          fill
          className="object-cover transition-all duration-500 group-hover/card:scale-105 group-hover/card:brightness-[0.6] group-hover/card:blur-[2px]"
          sizes="(max-width: 768px) 65vw, (max-width: 1200px) 33vw, 25vw"
        />

        {/* Hover Cart Icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all duration-300 transform translate-y-4 group-hover/card:translate-y-0">
          <div className="bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg text-primary hover:bg-primary hover:text-white transition-colors">
            <FiShoppingBag className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col text-center mt-auto">
        <h3 className="text-sm md:text-base font-semibold text-foreground group-hover/card:text-primary transition-colors truncate">
          {product.name}
        </h3>

        {/* Prices */}
        <div className="flex items-center justify-center gap-2 mt-2">
          <span className="text-base md:text-lg font-bold text-foreground">
            ৳ {product.price}
          </span>
          {product.oldPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ৳ {product.oldPrice}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}