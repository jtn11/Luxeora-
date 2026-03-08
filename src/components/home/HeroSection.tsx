// src/components/home/HeroSection.tsx
'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-stone-900 dark:bg-stone-950">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-400 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            New Collection 2025
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl font-light text-white leading-[0.95] tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Timeless <br />
            <span className="italic text-stone-400">Elegance</span>
          </h1>
          <p className="text-stone-400 text-lg max-w-md mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Discover premium products crafted for those who appreciate quality in every detail.
          </p>
          <div className="flex flex-wrap gap-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
            <Link
              href="/products"
              className="inline-flex items-center gap-3 bg-white text-stone-900 px-8 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-stone-100 transition-all duration-200 hover:gap-4"
            >
              Shop Collection <ArrowRight size={16} />
            </Link>
            <Link
              href="/products?featured=true"
              className="inline-flex items-center gap-3 border border-stone-700 text-white px-8 py-4 text-sm font-semibold uppercase tracking-widest hover:border-stone-400 transition-all duration-200"
            >
              View Featured
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-full hidden lg:block">
        <div className="relative h-full flex items-center justify-center">
          <div className="w-80 h-80 border border-stone-700 rotate-12 opacity-30" />
          <div className="absolute w-64 h-64 border border-stone-600 -rotate-6 opacity-20" />
          <div className="absolute w-48 h-48 border border-stone-500 rotate-24 opacity-10" />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-stone-50 dark:from-stone-950 to-transparent" />
    </section>
  );
}
