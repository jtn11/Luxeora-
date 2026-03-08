// src/components/product/ProductFilters.tsx
'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface ProductFiltersProps {
  categories: Category[];
  searchParams: Record<string, string | undefined>;
}

export function ProductFilters({ categories, searchParams }: ProductFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [priceRange, setPriceRange] = useState({
    min: searchParams.minPrice || '',
    max: searchParams.maxPrice || '',
  });

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([k, v]) => {
      if (v && k !== key && k !== 'page') params.set(k, v);
    });
    if (value) params.set(key, value);
    router.push(`${pathname}?${params.toString()}`);
  };

  const applyPriceRange = () => {
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([k, v]) => {
      if (v && k !== 'minPrice' && k !== 'maxPrice' && k !== 'page') params.set(k, v);
    });
    if (priceRange.min) params.set('minPrice', priceRange.min);
    if (priceRange.max) params.set('maxPrice', priceRange.max);
    router.push(`${pathname}?${params.toString()}`);
  };

  const clearFilters = () => {
    setPriceRange({ min: '', max: '' });
    router.push(pathname);
  };

  const hasFilters = searchParams.category || searchParams.minPrice || searchParams.maxPrice || searchParams.sortBy;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide">
          <SlidersHorizontal size={16} />
          Filters
        </div>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="text-xs text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Sort */}
      <FilterSection title="Sort By">
        <div className="space-y-1">
          {[
            { value: '', label: 'Newest' },
            { value: 'price_asc', label: 'Price: Low to High' },
            { value: 'price_desc', label: 'Price: High to Low' },
            { value: 'rating', label: 'Best Rated' },
            { value: 'popular', label: 'Most Popular' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => updateFilter('sortBy', option.value || null)}
              className={`w-full text-left px-4 py-3 text-sm transition-colors rounded-none ${(searchParams.sortBy || '') === option.value
                ? 'bg-white text-black font-medium'
                : 'hover:bg-[#1C1C1C] text-stone-400'
                }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Categories */}
      {categories.length > 0 && (
        <FilterSection title="Category">
          <div className="space-y-1">
            <button
              onClick={() => updateFilter('category', null)}
              className={`w-full text-left px-4 py-3 text-sm transition-colors rounded-none ${!searchParams.category
                ? 'bg-white text-black font-medium'
                : 'hover:bg-[#1C1C1C] text-stone-400'
                }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => updateFilter('category', cat.slug)}
                className={`w-full text-left px-4 py-3 text-sm transition-colors rounded-none ${searchParams.category === cat.slug
                  ? 'bg-white text-black font-medium'
                  : 'hover:bg-[#1C1C1C] text-stone-400'
                  }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </FilterSection>
      )}

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="space-y-4 px-1">
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-[10px] uppercase font-bold tracking-widest text-[#666] mb-2 block">Min</label>
              <input
                type="number"
                placeholder="₹0"
                value={priceRange.min}
                onChange={(e) => setPriceRange((p) => ({ ...p, min: e.target.value }))}
                className="w-full bg-transparent border-b border-[#333] pb-2 text-sm focus:outline-none focus:border-white transition-colors"
              />
            </div>
            <div className="flex-1">
              <label className="text-[10px] uppercase font-bold tracking-widest text-[#666] mb-2 block">Max</label>
              <input
                type="number"
                placeholder="₹1000"
                value={priceRange.max}
                onChange={(e) => setPriceRange((p) => ({ ...p, max: e.target.value }))}
                className="w-full bg-transparent border-b border-[#333] pb-2 text-sm focus:outline-none focus:border-white transition-colors"
              />
            </div>
          </div>
          <button onClick={applyPriceRange} className="w-full py-3 text-xs font-bold uppercase tracking-widest border border-[#333] hover:border-white transition-all rounded-sm">
            Apply
          </button>
        </div>
      </FilterSection>

      {/* Featured */}
      <FilterSection title="Type">
        <div className="space-y-1">
          <button
            onClick={() => updateFilter('featured', searchParams.featured ? null : 'true')}
            className={`w-full text-left px-4 py-3 text-sm transition-colors rounded-none ${searchParams.featured
              ? 'bg-white text-black font-medium'
              : 'hover:bg-[#1C1C1C] text-stone-400'
              }`}
          >
            ✦ Featured Only
          </button>
        </div>
      </FilterSection>
    </div>
  );
}

function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border-b border-[#222] pb-6 mb-2">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full mb-4 text-xs font-bold uppercase tracking-widest text-[#CCC] hover:text-white transition-colors"
      >
        {title}
        <ChevronDown
          size={16}
          className={`transition-transform text-[#666] ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && children}
    </div>
  );
}
