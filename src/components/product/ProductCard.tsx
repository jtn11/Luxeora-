// src/components/product/ProductCard.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { useCartStore } from '@/store/cart.store';
import { useWishlistStore } from '@/store/wishlist.store';
import { useToastStore } from '@/store/toast.store';
import type { Product } from '@/types';
import { formatPrice, getDiscountPercent } from '@/utils/format';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact' | 'wide';
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { success } = useToastStore();

  const inWishlist = isInWishlist(product.id);
  const discount = getDiscountPercent(product.price, product.comparePrice);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAddingToCart(true);
    addItem(product);
    success(`${product.name} added to cart`);
    setTimeout(() => setIsAddingToCart(false), 1000);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
    success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <div className="group relative bg-white dark:bg-stone-900 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      {/* Image container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-100 dark:bg-stone-800">
        <Link href={`/products/${product.slug}`}>
          {product.images[imageIndex] ? (
            <Image
              src={product.images[imageIndex]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-stone-400">
              <ShoppingBag size={48} strokeWidth={1} />
            </div>
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="badge bg-red-500 text-white">-{discount}%</span>
          )}
          {product.featured && (
            <span className="badge bg-stone-900 dark:bg-stone-50 text-stone-50 dark:text-stone-900">
              Featured
            </span>
          )}
          {product.stock === 0 && (
            <span className="badge bg-stone-400 text-white">Sold Out</span>
          )}
          {product.stock > 0 && product.stock <= 5 && (
            <span className="badge bg-amber-500 text-white">Low Stock</span>
          )}
        </div>

        {/* Action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 ease-out">
          <button
            onClick={handleToggleWishlist}
            className="p-2.5 bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm shadow-md hover:bg-white dark:hover:bg-stone-800 rounded-full transition-colors"
            aria-label="Toggle wishlist"
          >
            <Heart
              size={18}
              className={inWishlist ? 'fill-red-500 text-red-500' : 'text-stone-600'}
            />
          </button>
          <Link
            href={`/products/${product.slug}`}
            className="p-2.5 bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm shadow-md hover:bg-white dark:hover:bg-stone-800 rounded-full transition-colors"
            aria-label="Quick view"
          >
            <Eye size={18} className="text-stone-600" />
          </Link>
        </div>

        {/* Multiple images indicator */}
        {product.images.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {product.images.slice(0, 4).map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.preventDefault();
                  setImageIndex(i);
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all ${i === imageIndex ? 'bg-white w-4' : 'bg-white/60'
                  }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Product info */}
      <div className="p-5 flex flex-col h-full">
        <p className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
          {product.category.name}
        </p>
        <Link href={`/products/${product.slug}`} className="mb-2">
          <h3 className="text-[15px] font-medium text-stone-900 dark:text-stone-50 hover:text-stone-600 dark:hover:text-stone-300 transition-colors line-clamp-2 leading-relaxed">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        {product.averageRating !== undefined && product.reviewCount !== undefined && (
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={12}
                  className={
                    star <= Math.round(product.averageRating!)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-stone-300 dark:text-stone-600'
                  }
                />
              ))}
            </div>
            <span className="text-xs text-stone-400">({product.reviewCount})</span>
          </div>
        )}

        {/* Price + Add to cart */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-stone-900 dark:text-stone-50">
              {formatPrice(product.price)}
            </span>
            {product.comparePrice && (
              <span className="text-sm text-stone-400 line-through">
                {formatPrice(product.comparePrice)}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || isAddingToCart}
            className="p-2.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-50 hover:bg-stone-900 hover:text-white dark:hover:bg-stone-50 dark:hover:text-stone-900 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-md hover:-translate-y-0.5"
            aria-label="Add to cart"
          >
            <ShoppingBag size={18} className={isAddingToCart ? 'animate-bounce' : ''} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-white dark:bg-stone-900 rounded-xl overflow-hidden shadow-sm animate-pulse">
      <div className="aspect-[4/5] bg-stone-200 dark:bg-stone-800" />
      <div className="p-5 flex flex-col gap-3">
        <div className="h-3 bg-stone-200 dark:bg-stone-800 w-1/4 rounded-full" />
        <div className="space-y-2">
          <div className="h-4 bg-stone-200 dark:bg-stone-800 w-full rounded-full" />
          <div className="h-4 bg-stone-200 dark:bg-stone-800 w-2/3 rounded-full" />
        </div>
        <div className="flex justify-between items-center mt-2">
          <div className="h-5 bg-stone-200 dark:bg-stone-800 w-1/3 rounded-full" />
          <div className="h-10 w-10 bg-stone-200 dark:bg-stone-800 rounded-full" />
        </div>
      </div>
    </div>
  );
}
