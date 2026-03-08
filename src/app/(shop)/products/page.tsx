// src/app/(shop)/products/page.tsx
import { Suspense } from 'react';
import { prisma } from '@/lib/prisma';
import { ProductCard, ProductCardSkeleton } from '@/components/product/ProductCard';
import { ProductFilters } from '@/components/product/ProductFilters';
import type { ProductFilters as Filters } from '@/types';

interface Props {
  searchParams: Promise<{
    search?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    sortBy?: string;
    featured?: string;
    page?: string;
  }>;
}

async function ProductGrid({ searchParams }: { searchParams: Awaited<Props['searchParams']> }) {
  const page = Number(searchParams.page) || 1;
  const limit = 12;
  const skip = (page - 1) * limit;

  const where: any = { active: true };

  if (searchParams.search) {
    where.OR = [
      { name: { contains: searchParams.search, mode: 'insensitive' } },
      { description: { contains: searchParams.search, mode: 'insensitive' } },
      { tags: { has: searchParams.search } },
    ];
  }

  if (searchParams.category) {
    where.category = { slug: searchParams.category };
  }

  if (searchParams.minPrice || searchParams.maxPrice) {
    where.price = {};
    if (searchParams.minPrice) where.price.gte = Number(searchParams.minPrice);
    if (searchParams.maxPrice) where.price.lte = Number(searchParams.maxPrice);
  }

  if (searchParams.featured === 'true') {
    where.featured = true;
  }

  let orderBy: any = { createdAt: 'desc' };
  if (searchParams.sortBy === 'price_asc') orderBy = { price: 'asc' };
  else if (searchParams.sortBy === 'price_desc') orderBy = { price: 'desc' };

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        category: true,
        reviews: { select: { rating: true } },
      },
      orderBy,
      skip,
      take: limit,
    }),
    prisma.product.count({ where }),
  ]);

  const productsWithRatings = products.map((p) => ({
    ...p,
    averageRating: p.reviews.length
      ? p.reviews.reduce((s, r) => s + r.rating, 0) / p.reviews.length
      : 0,
    reviewCount: p.reviews.length,
  }));

  const totalPages = Math.ceil(total / limit);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-stone-500">
          {total} {total === 1 ? 'product' : 'products'} found
        </p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-display text-2xl text-stone-400 mb-2">No products found</p>
          <p className="text-stone-500 text-sm">Try adjusting your filters or search term</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
          {productsWithRatings.map((product) => (
            <ProductCard key={product.id} product={product as any} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-12">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <a
              key={p}
              href={`?${new URLSearchParams({ ...searchParams, page: String(p) })}`}
              className={`w-10 h-10 flex items-center justify-center text-sm font-medium border transition-colors ${
                p === page
                  ? 'bg-stone-900 dark:bg-stone-50 text-stone-50 dark:text-stone-900 border-stone-900 dark:border-stone-50'
                  : 'border-stone-200 dark:border-stone-700 hover:border-stone-400 dark:hover:border-stone-500'
              }`}
            >
              {p}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const categories = await prisma.category.findMany({
    select: { id: true, name: true, slug: true },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 page-enter">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">Discover</p>
        <h1 className="section-title">
          {params.search
            ? `Results for "${params.search}"`
            : params.category
            ? `${params.category.charAt(0).toUpperCase() + params.category.slice(1)}`
            : 'All Products'}
        </h1>
      </div>

      <div className="lg:grid lg:grid-cols-[240px,1fr] gap-12">
        {/* Sidebar Filters */}
        <aside className="hidden lg:block">
          <ProductFilters categories={categories} searchParams={params} />
        </aside>

        {/* Product Grid */}
        <div>
          <Suspense
            fallback={
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            }
          >
            <ProductGrid searchParams={params} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
