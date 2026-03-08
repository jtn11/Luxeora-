// src/app/(shop)/products/[id]/page.tsx
'use client';

import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Heart, ShoppingBag, Star, Truck, Shield, ChevronLeft, Minus, Plus } from 'lucide-react';
import { useCartStore } from '@/store/cart.store';
import { useWishlistStore } from '@/store/wishlist.store';
import { useToastStore } from '@/store/toast.store';
import { ProductCard } from '@/components/product/ProductCard';
import { ReviewSection } from '@/components/product/ReviewSection';
import { formatPrice, getDiscountPercent } from '@/utils/format';
import { useEffect, use } from 'react';

// NOTE: In production this would be a server component fetching from DB
// Shown here as client for demo purposes with mock data

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews' | 'shipping'>('description');
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { success } = useToastStore();

  // Fetch product data on load
  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${unwrappedParams.id}`);
        if (!res.ok) {
          if (res.status === 404) notFound();
          throw new Error('Failed to fetch product');
        }
        const data = await res.json();
        setProduct(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [unwrappedParams.id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
        {/* Breadcrumb Skeleton */}
        <div className="h-4 bg-stone-200 dark:bg-stone-800 w-1/3 rounded mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Images Skeleton */}
          <div className="space-y-3">
            <div className="aspect-square bg-stone-200 dark:bg-stone-800 rounded-2xl" />
            <div className="flex gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-20 h-20 bg-stone-200 dark:bg-stone-800 rounded-lg" />
              ))}
            </div>
          </div>

          {/* Product Info Skeleton */}
          <div className="flex flex-col gap-6 pt-4">
            <div>
              <div className="h-3 bg-stone-200 dark:bg-stone-800 w-24 rounded-full mb-4" />
              <div className="h-10 bg-stone-200 dark:bg-stone-800 w-3/4 rounded-lg mb-4" />
              <div className="h-6 bg-stone-200 dark:bg-stone-800 w-1/3 rounded-full mb-6" />
              <div className="h-10 bg-stone-200 dark:bg-stone-800 w-1/4 rounded-lg" />
            </div>

            <div className="space-y-3 mt-6">
              <div className="h-12 bg-stone-200 dark:bg-stone-800 w-full rounded-xl" />
              <div className="h-12 bg-stone-200 dark:bg-stone-800 w-full rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  const inWishlist = isInWishlist(product.id);
  const discount = getDiscountPercent(product.price, product.comparePrice);

  const handleAddToCart = () => {
    addItem(product, quantity);
    success(`${product.name} added to cart`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 page-enter">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-stone-400 mb-8">
        <Link href="/" className="hover:text-stone-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-stone-600 transition-colors">Products</Link>
        <span>/</span>
        <Link
          href={`/products?category=${product.category.slug}`}
          className="hover:text-stone-600 transition-colors"
        >
          {product.category.name}
        </Link>
        <span>/</span>
        <span className="text-stone-600 dark:text-stone-400 truncate max-w-[200px]">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
        {/* Images */}
        <div className="space-y-4">
          {/* Main image */}
          <div className="relative aspect-square bg-white dark:bg-stone-900 rounded-2xl overflow-hidden shadow-sm border border-stone-100 dark:border-stone-800">
            {product.images[selectedImage] && (
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                priority
                className="object-cover transition-transform duration-500 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            )}
            {discount > 0 && (
              <span className="absolute top-4 left-4 badge bg-red-500 text-white shadow-sm">
                -{discount}%
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {product.images.map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${i === selectedImage
                    ? 'border-stone-900 dark:border-stone-50 ring-2 ring-stone-900/10 dark:ring-stone-50/10 ring-offset-1 dark:ring-offset-stone-950'
                    : 'border-transparent hover:border-stone-300 dark:hover:border-stone-700 opacity-70 hover:opacity-100'
                    }`}
                >
                  <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-8">
          <div>
            <Link
              href={`/products?category=${product.category.slug}`}
              className="text-xs font-semibold uppercase tracking-widest text-stone-500 hover:text-stone-800 dark:hover:text-stone-300 transition-colors"
            >
              {product.category.name}
            </Link>
            <h1 className="font-display text-3xl lg:text-4xl xl:text-5xl font-medium mt-3 mb-5 leading-tight text-stone-900 dark:text-stone-50">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className={
                      star <= Math.round(product.averageRating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-stone-300 dark:text-stone-600'
                    }
                  />
                ))}
              </div>
              <span className="text-sm font-medium">{product.averageRating}</span>
              <button
                onClick={() => setActiveTab('reviews')}
                className="text-sm text-stone-400 hover:text-stone-600 transition-colors"
              >
                ({product.reviewCount} reviews)
              </button>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4 mt-2">
              <span className="font-display text-3xl font-semibold text-stone-900 dark:text-stone-50">
                {formatPrice(product.price)}
              </span>
              {product.comparePrice && (
                <span className="text-xl text-stone-400 line-through font-medium">
                  {formatPrice(product.comparePrice)}
                </span>
              )}
              {discount > 0 && (
                <span className="text-sm font-semibold text-red-600 bg-red-50 dark:bg-red-500/10 px-2.5 py-1 rounded-full">
                  Save {discount}%
                </span>
              )}
            </div>
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${product.stock > 5
                ? 'bg-green-500'
                : product.stock > 0
                  ? 'bg-amber-500'
                  : 'bg-red-500'
                }`}
            />
            <span className="text-sm text-stone-600 dark:text-stone-400">
              {product.stock === 0
                ? 'Out of stock'
                : product.stock <= 5
                  ? `Only ${product.stock} left in stock`
                  : 'In stock'}
            </span>
          </div>

          {/* Quantity + Add to cart */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <label className="text-sm font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-50">Quantity</label>
              <div className="flex items-center border-2 border-stone-200 dark:border-stone-800 rounded-lg overflow-hidden bg-white dark:bg-stone-950">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3.5 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors text-stone-600 dark:text-stone-400"
                >
                  <Minus size={16} strokeWidth={2.5} />
                </button>
                <span className="px-6 text-base font-semibold min-w-[3.5rem] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  className="p-3.5 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors disabled:opacity-40 text-stone-600 dark:text-stone-400"
                >
                  <Plus size={16} strokeWidth={2.5} />
                </button>
              </div>
            </div>

            <div className="flex gap-4 pt-2">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="btn-primary flex-1 py-4 text-base font-semibold tracking-wide rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <ShoppingBag size={20} />
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button
                onClick={() => {
                  toggleItem(product);
                  success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist');
                }}
                className={`btn-secondary p-4 rounded-xl shadow-sm hover:shadow-md transition-all ${inWishlist ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800' : ''}`}
              >
                <Heart
                  size={20}
                  className={inWishlist ? 'fill-red-500 text-red-500' : ''}
                />
              </button>
            </div>
          </div>

          {/* Trust badges */}
          <div className="border-t border-stone-200 dark:border-stone-800 pt-6 space-y-3">
            {[
              { icon: Truck, text: 'Free shipping on orders over $100' },
              { icon: Shield, text: 'Secure checkout & money-back guarantee' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-sm text-stone-500">
                <Icon size={16} strokeWidth={1.5} />
                {text}
              </div>
            ))}
          </div>

          {/* Tags */}
          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs border border-stone-200 dark:border-stone-700 text-stone-500"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tabs: Description / Reviews / Shipping */}
      <div className="mt-16 border-t border-stone-200 dark:border-stone-800">
        <div className="flex gap-8 border-b border-stone-200 dark:border-stone-800">
          {(['description', 'reviews', 'shipping'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 text-sm font-medium uppercase tracking-wide border-b-2 transition-colors ${activeTab === tab
                ? 'border-stone-900 dark:border-stone-50 text-stone-900 dark:text-stone-50'
                : 'border-transparent text-stone-400 hover:text-stone-600'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="py-8">
          {activeTab === 'description' && (
            <div className="max-w-2xl">
              <div className="prose prose-stone dark:prose-invert text-sm leading-relaxed whitespace-pre-line">
                {product.description}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                {[
                  { label: 'SKU', value: product.sku },
                  { label: 'Weight', value: `${product.weight} kg` },
                  { label: 'Category', value: product.category.name },
                  { label: 'Tags', value: product.tags.join(', ') },
                ].map(({ label, value }) => (
                  <div key={label} className="flex gap-3">
                    <span className="text-stone-400 min-w-[80px]">{label}</span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <ReviewSection productId={product.id} rating={product.averageRating} count={product.reviewCount} />
          )}

          {activeTab === 'shipping' && (
            <div className="max-w-2xl space-y-4 text-sm text-stone-600 dark:text-stone-400">
              <p className="font-semibold text-stone-900 dark:text-stone-50 text-base">Shipping Information</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Standard shipping: 5-7 business days ($9.99)</li>
                <li>Express shipping: 2-3 business days ($19.99)</li>
                <li>Overnight shipping: Next business day ($39.99)</li>
                <li>Free standard shipping on orders over $100</li>
              </ul>
              <p className="font-semibold text-stone-900 dark:text-stone-50 mt-6 text-base">Returns</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>30-day return policy</li>
                <li>Items must be in original condition</li>
                <li>Free returns on all orders</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
