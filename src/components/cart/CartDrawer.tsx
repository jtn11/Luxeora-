// src/components/cart/CartDrawer.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, ShoppingBag, Minus, Plus, Trash2 } from 'lucide-react';
import { useCartStore } from '@/store/cart.store';
import { formatPrice } from '@/utils/format';

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice } = useCartStore();
  const total = getTotalPrice();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!mounted) return null;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-md bg-white dark:bg-stone-950 shadow-2xl transition-transform duration-300 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} />
            <h2 className="font-display text-xl font-semibold">Your Cart</h2>
            <span className="badge bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                <ShoppingBag size={28} className="text-stone-400" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-medium text-stone-700 dark:text-stone-300">Your cart is empty</p>
                <p className="text-sm text-stone-400 mt-1">Add some products to get started</p>
              </div>
              <button onClick={closeCart} className="btn-secondary mt-2">
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-stone-100 dark:divide-stone-800">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-4">
                  {/* Image */}
                  <div className="relative w-20 h-24 bg-stone-100 dark:bg-stone-800 shrink-0 overflow-hidden">
                    {item.product.images[0] ? (
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <ShoppingBag size={24} className="text-stone-300" />
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <div>
                        <p className="text-xs text-stone-400 uppercase tracking-wide">
                          {item.product.category.name}
                        </p>
                        <p className="text-sm font-medium line-clamp-2 mt-0.5 leading-snug">
                          {item.product.name}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="text-stone-400 hover:text-red-500 transition-colors p-1 shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity */}
                      <div className="flex items-center border border-stone-200 dark:border-stone-700">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="p-1.5 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-sm font-medium min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          className="p-1.5 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors disabled:opacity-40"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <p className="font-semibold text-sm">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-stone-200 dark:border-stone-800 space-y-4">
            {/* Subtotal */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Subtotal</span>
                <span className="font-medium">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Shipping</span>
                <span className="font-medium text-green-600">
                  {total >= 100 ? 'Free' : formatPrice(9.99)}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold pt-2 border-t border-stone-100 dark:border-stone-800">
                <span>Total</span>
                <span>{formatPrice(total >= 100 ? total : total + 9.99)}</span>
              </div>
            </div>

            <Link href="/checkout" onClick={closeCart} className="btn-primary w-full">
              Proceed to Checkout
            </Link>
            <Link
              href="/cart"
              onClick={closeCart}
              className="btn-secondary w-full text-center block"
            >
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
