// src/components/layout/Navbar.tsx
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';
import { useCartStore } from '@/store/cart.store';
import { Search, ShoppingBag, Heart, User, Menu, X, Sun, Moon, ChevronDown } from 'lucide-react';

const navLinks = [
  { href: '/products', label: 'All Products' },
  {
    label: 'Categories',
    children: [
      { href: '/products?category=clothing', label: 'Clothing' },
      { href: '/products?category=accessories', label: 'Accessories' },
      { href: '/products?category=home', label: 'Home & Living' },
      { href: '/products?category=beauty', label: 'Beauty' },
    ],
  },
  { href: '/products?featured=true', label: 'Featured' },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { getTotalItems, toggleCart } = useCartStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const totalItems = getTotalItems();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-white/95 dark:bg-stone-950/95 backdrop-blur-md shadow-sm'
        : 'bg-white dark:bg-stone-950'
        } border-b border-stone-200 dark:border-stone-800`}
    >
      {/* Announcement bar */}
      <div className="bg-stone-900 dark:bg-stone-800 text-stone-50 text-center py-2 text-xs tracking-widest uppercase">
        Free shipping on orders over ₹100 · Use code LUXE10 for 10% off
      </div>

      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50 shrink-0"
          >
            LUXE STORE
          </Link>

          {/* Desktop Nav - Centered */}
          <nav className="hidden lg:flex flex-1 justify-center items-center gap-8">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="relative group">
                  <button className="flex items-center gap-1 text-sm tracking-wide text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-50 transition-colors uppercase font-medium">
                    {link.label}
                    <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
                  </button>
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-3 text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 hover:text-stone-900 dark:hover:text-stone-50 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href!}
                  className={`text-sm tracking-wide uppercase font-medium transition-colors ${pathname === link.href
                    ? 'text-stone-900 dark:text-stone-50'
                    : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-50'
                    }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            {/* Search */}
            {searchOpen ? (
              <form onSubmit={handleSearch} className="hidden sm:flex items-center">
                <input
                  ref={searchRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-48 lg:w-64 border-b border-stone-300 dark:border-stone-700 bg-transparent px-2 py-1 text-sm focus:outline-none focus:border-stone-900 dark:focus:border-stone-400"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition-colors"
                >
                  <X size={18} />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
            )}

            {/* Theme toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition-colors hidden sm:block"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            )}

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition-colors hidden sm:block"
              aria-label="Wishlist"
            >
              <Heart size={20} />
            </Link>

            {/* Account */}
            <Link
              href="/profile/orders"
              className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition-colors hidden sm:block"
              aria-label="Account"
            >
              <User size={20} />
            </Link>

            {/* Cart */}
            <button
              onClick={toggleCart}
              className="relative p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition-colors"
              aria-label={`Cart (${mounted ? totalItems : 0} items)`}
            >
              <ShoppingBag size={20} />
              {mounted && totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-stone-900 dark:bg-stone-50 text-[10px] font-bold text-stone-50 dark:text-stone-900">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition-colors lg:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="sm:hidden pb-2">
          <form onSubmit={handleSearch} className="flex items-center border-b border-stone-300 dark:border-stone-700">
            <Search size={16} className="text-stone-400 mr-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-1 bg-transparent py-2 text-sm focus:outline-none"
            />
          </form>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-stone-200 dark:border-stone-800 bg-white/95 dark:bg-stone-950/95 backdrop-blur-md shadow-md absolute w-full">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <p className="px-3 py-2 text-xs font-semibold uppercase tracking-widest text-stone-400">
                    {link.label}
                  </p>
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-6 py-2 text-sm text-stone-700 dark:text-stone-300"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href!}
                  className="block px-3 py-2 text-sm font-medium uppercase tracking-wide"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              )
            )}
            <div className="pt-4 border-t border-stone-200 dark:border-stone-800 flex items-center gap-4 px-3">
              <Link href="/profile" className="flex items-center gap-2 text-sm" onClick={() => setMobileOpen(false)}>
                <User size={18} /> Account
              </Link>
              <Link href="/wishlist" className="flex items-center gap-2 text-sm" onClick={() => setMobileOpen(false)}>
                <Heart size={18} /> Wishlist
              </Link>
              {mounted && (
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="flex items-center gap-2 text-sm"
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                  {theme === 'dark' ? 'Light' : 'Dark'} Mode
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
