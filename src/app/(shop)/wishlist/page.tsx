// src/app/(shop)/wishlist/page.tsx
'use client';

import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlist.store';
import { useCartStore } from '@/store/cart.store';
import { useToastStore } from '@/store/toast.store';
import { ProductCard } from '@/components/product/ProductCard';

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlistStore();
  const { addItem } = useCartStore();
  const { success } = useToastStore();

  const handleAddAll = () => {
    items.forEach((product) => addItem(product));
    success(`${items.length} items added to cart`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 page-enter">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">Saved</p>
          <h1 className="section-title">
            My Wishlist
            {items.length > 0 && (
              <span className="text-stone-400 text-2xl ml-3">({items.length})</span>
            )}
          </h1>
        </div>

        {items.length > 0 && (
          <div className="flex gap-3">
            <button onClick={handleAddAll} className="btn-primary text-sm py-2">
              <ShoppingBag size={16} /> Add All to Cart
            </button>
            <button onClick={clearWishlist} className="btn-secondary text-sm py-2">
              Clear All
            </button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-24">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
            <Heart size={36} strokeWidth={1} className="text-stone-400" />
          </div>
          <p className="font-display text-2xl text-stone-400 mb-2">Your wishlist is empty</p>
          <p className="text-stone-400 text-sm mb-8">
            Save your favorite items and come back later.
          </p>
          <Link href="/products" className="btn-primary">Explore Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
