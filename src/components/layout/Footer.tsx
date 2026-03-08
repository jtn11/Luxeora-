// src/components/layout/Footer.tsx
import Link from 'next/link';
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-stone-900 dark:bg-stone-950 text-stone-300 mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <p className="font-display text-3xl font-bold text-white mb-4">LUXE</p>
            <p className="text-sm leading-relaxed text-stone-400 mb-6">
              Curated premium products for the discerning shopper. Quality over quantity, always.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-2 rounded-none border border-stone-700 text-stone-400 hover:border-stone-400 hover:text-white transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-6">Shop</h4>
            <ul className="space-y-3">
              {[
                { href: '/products', label: 'All Products' },
                { href: '/products?featured=true', label: 'Featured' },
                { href: '/products?category=new', label: "New Arrivals" },
                { href: '/products?sale=true', label: 'Sale' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-stone-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-6">Account</h4>
            <ul className="space-y-3">
              {[
                { href: '/profile', label: 'My Profile' },
                { href: '/profile/orders', label: 'Orders' },
                { href: '/wishlist', label: 'Wishlist' },
                { href: '/cart', label: 'Cart' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-stone-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-6">
              Newsletter
            </h4>
            <p className="text-sm text-stone-400 mb-4">
              Subscribe for exclusive deals and new arrivals.
            </p>
            <form className="flex gap-0">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-stone-800 border border-stone-700 px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:outline-none focus:border-stone-400 min-w-0"
              />
              <button className="bg-white text-stone-900 px-4 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-stone-200 transition-colors shrink-0">
                <Mail size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} LUXE. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item) => (
              <a key={item} href="#" className="text-xs text-stone-500 hover:text-stone-300 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
