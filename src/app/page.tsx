// src/app/page.tsx
import Link from 'next/link';
import { ArrowRight, Truck, Shield, RotateCcw, Star } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/product/ProductCard';
import { HeroSection } from '@/components/home/HeroSection';

async function getFeaturedProducts() {
  return prisma.product.findMany({
    where: { featured: true, active: true },
    include: { category: true, reviews: { select: { rating: true } } },
    take: 8,
    orderBy: { createdAt: 'desc' },
  });
}

async function getCategories() {
  return prisma.category.findMany({
    where: { parentId: null },
    include: { _count: { select: { products: true } } },
    take: 6,
  });
}

async function getNewArrivals() {
  return prisma.product.findMany({
    where: { active: true },
    include: { category: true, reviews: { select: { rating: true } } },
    take: 4,
    orderBy: { createdAt: 'desc' },
  });
}

export default async function HomePage() {
  const [featuredProducts, categories, newArrivals] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
    getNewArrivals(),
  ]);

  const productsWithRatings = featuredProducts.map((p) => ({
    ...p,
    averageRating: p.reviews.length
      ? p.reviews.reduce((s, r) => s + r.rating, 0) / p.reviews.length
      : 0,
    reviewCount: p.reviews.length,
  }));

  return (
    <div className="page-enter">
      {/* Hero */}
      <HeroSection />

      {/* Trust badges */}
      <section className="border-y border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'On orders over ₹100' },
              { icon: Shield, title: 'Secure Payment', desc: '100% protected transactions' },
              { icon: RotateCcw, title: 'Free Returns', desc: '30-day return policy' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-stone-200 dark:border-stone-700 shrink-0">
                  <Icon size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-semibold text-sm">{title}</p>
                  <p className="text-xs text-stone-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">Browse</p>
              <h2 className="section-title">Shop by Category</h2>
            </div>
            <Link
              href="/products"
              className="hidden sm:flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="group card-base p-6 text-center hover:border-stone-400 dark:hover:border-stone-500 transition-colors"
              >
                {cat.image ? (
                  <div className="w-16 h-16 mx-auto mb-3 overflow-hidden rounded-none">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>
                ) : (
                  <div className="w-16 h-16 mx-auto mb-3 bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                    <Star size={24} strokeWidth={1} className="text-stone-400" />
                  </div>
                )}
                <p className="text-sm font-medium group-hover:text-stone-600 dark:group-hover:text-stone-300 transition-colors">
                  {cat.name}
                </p>
                <p className="text-xs text-stone-400 mt-0.5">{cat._count.products} items</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      {productsWithRatings.length > 0 && (
        <section className="bg-stone-50 dark:bg-stone-900/50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">Curated</p>
                <h2 className="section-title">Featured Products</h2>
              </div>
              <Link
                href="/products?featured=true"
                className="hidden sm:flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all"
              >
                View All <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {productsWithRatings.map((product) => (
                <ProductCard key={product.id} product={product as any} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">Just In</p>
              <h2 className="section-title">New Arrivals</h2>
            </div>
            <Link
              href="/products"
              className="hidden sm:flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all"
            >
              Shop Now <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="bg-stone-900 dark:bg-stone-800 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-4">Limited Time</p>
          <h2 className="font-display text-4xl lg:text-6xl font-light mb-6 text-balance">
            Get 10% off your first order
          </h2>
          <p className="text-stone-400 mb-8 max-w-md mx-auto">
            Sign up for our newsletter and receive an exclusive discount code.
          </p>
          <div className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-stone-800 dark:bg-stone-700 border border-stone-700 dark:border-stone-600 px-5 py-4 text-sm text-white placeholder:text-stone-500 focus:outline-none focus:border-stone-400"
            />
            <button className="bg-white text-stone-900 px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-stone-100 transition-colors shrink-0">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
