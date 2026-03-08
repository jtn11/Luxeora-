// src/app/profile/orders/page.tsx
import Link from 'next/link';
import Image from 'next/image';
import { getCurrentUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { formatPrice, formatDate, getStatusColor } from '@/utils/format';
import { Package, ArrowRight, User } from 'lucide-react';
import { LogoutButton } from '@/components/auth/LogoutButton';

export default async function OrderHistoryPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: {
      items: {
        include: {
          product: { select: { id: true, name: true, images: true, slug: true } },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 page-enter">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className="text-stone-400 hover:text-stone-600 transition-colors">
          ← Back to Home
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Account Sidebar */}
        <div className="md:col-span-1 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">Account</p>
            <h1 className="font-display text-3xl font-light mb-6">Profile</h1>
          </div>

          <div className="card-base p-6 space-y-6">
            <div className="flex items-center gap-4 border-b border-stone-200 dark:border-stone-800 pb-6">
              <div className="w-12 h-12 bg-stone-100 dark:bg-stone-800 rounded-full flex items-center justify-center shrink-0">
                <User size={24} className="text-stone-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-stone-900 dark:text-stone-50 truncate">{user.name}</p>
                <p className="text-sm text-stone-500 truncate">{user.email}</p>
              </div>
            </div>

            <nav className="space-y-2">
              <Link
                href="/profile/orders"
                className="block px-3 py-2 -mx-3 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-50 font-medium text-sm"
              >
                Order History
              </Link>
              <Link
                href="/wishlist"
                className="block px-3 py-2 -mx-3 rounded-lg hover:bg-stone-50 dark:hover:bg-stone-800/50 text-stone-600 dark:text-stone-400 font-medium text-sm transition-colors"
              >
                Wishlist
              </Link>
            </nav>

            <div className="pt-6 border-t border-stone-200 dark:border-stone-800">
              <LogoutButton />
            </div>
          </div>
        </div>

        {/* Orders Main Content */}
        <div className="md:col-span-3">
          <h2 className="text-xl font-medium mb-6">Order History</h2>

          {orders.length === 0 ? (
            <div className="text-center py-20 card-base">
              <Package size={48} className="mx-auto mb-4 text-stone-300" strokeWidth={1} />
              <p className="font-display text-xl text-stone-400 mb-2">No orders yet</p>
              <p className="text-stone-400 text-sm mb-6">When you place an order, it will appear here.</p>
              <Link href="/products" className="btn-primary">Start Shopping</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="card-base overflow-hidden">
                  {/* Order header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 bg-stone-50 dark:bg-stone-900/50 border-b border-stone-200 dark:border-stone-800">
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div>
                        <p className="text-xs text-stone-400 uppercase tracking-wide">Order</p>
                        <p className="font-mono font-medium">{order.orderNumber}</p>
                      </div>
                      <div>
                        <p className="text-xs text-stone-400 uppercase tracking-wide">Date</p>
                        <p>{formatDate(order.createdAt)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-stone-400 uppercase tracking-wide">Total</p>
                        <p className="font-semibold">{formatPrice(order.total)}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1 ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>

                  {/* Order items */}
                  <div className="divide-y divide-stone-100 dark:divide-stone-800">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex gap-4 p-4">
                        <div className="relative w-16 h-16 bg-stone-100 dark:bg-stone-800 shrink-0 overflow-hidden">
                          {item.product.images[0] ? (
                            <Image
                              src={item.product.images[0]}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <Package size={20} className="absolute inset-0 m-auto text-stone-400" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/products/${item.product.slug}`}
                            className="text-sm font-medium hover:text-stone-600 transition-colors line-clamp-1"
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-stone-400 mt-0.5">
                            Qty: {item.quantity} × {formatPrice(item.price)}
                          </p>
                        </div>
                        <p className="text-sm font-medium shrink-0">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Order footer */}
                  <div className="px-5 py-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                    <div className="text-xs text-stone-400 space-y-0.5">
                      <p>Subtotal: {formatPrice(order.subtotal)}</p>
                      <p>Shipping: {order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</p>
                    </div>
                    <div className="flex gap-3">
                      {order.status === 'DELIVERED' && (
                        <Link
                          href={`/products`}
                          className="text-xs font-medium text-stone-500 hover:text-stone-700 flex items-center gap-1"
                        >
                          Buy Again <ArrowRight size={12} />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
