// src/app/admin/page.tsx
import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { formatPrice } from '@/utils/format';
import {
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  AlertTriangle,
} from 'lucide-react';

async function getAdminStats() {
  const [
    totalProducts,
    totalOrders,
    totalUsers,
    revenueData,
    recentOrders,
    lowStockProducts,
    ordersByStatus,
  ] = await Promise.all([
    prisma.product.count({ where: { active: true } }),
    prisma.order.count(),
    prisma.user.count({ where: { role: 'USER' } }),
    prisma.order.aggregate({
      _sum: { total: true },
      where: { status: { not: 'CANCELLED' } },
    }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { name: true, email: true } } },
    }),
    prisma.product.findMany({
      where: { stock: { lte: 5 }, active: true },
      take: 5,
      orderBy: { stock: 'asc' },
    }),
    prisma.order.groupBy({
      by: ['status'],
      _count: { status: true },
    }),
  ]);

  return {
    totalProducts,
    totalOrders,
    totalUsers,
    totalRevenue: revenueData._sum.total || 0,
    recentOrders,
    lowStockProducts,
    ordersByStatus,
  };
}

export default async function AdminDashboard() {
  // Uncomment in production:
  // await requireAdmin();

  const stats = await getAdminStats();

  const statCards = [
    {
      title: 'Total Revenue',
      value: formatPrice(stats.totalRevenue),
      icon: DollarSign,
      color: 'text-green-600',
      bg: 'bg-green-50 dark:bg-green-950/30',
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders.toLocaleString(),
      icon: ShoppingCart,
      color: 'text-blue-600',
      bg: 'bg-blue-50 dark:bg-blue-950/30',
    },
    {
      title: 'Products',
      value: stats.totalProducts.toLocaleString(),
      icon: Package,
      color: 'text-purple-600',
      bg: 'bg-purple-50 dark:bg-purple-950/30',
    },
    {
      title: 'Customers',
      value: stats.totalUsers.toLocaleString(),
      icon: Users,
      color: 'text-amber-600',
      bg: 'bg-amber-50 dark:bg-amber-950/30',
    },
  ];

  const adminLinks = [
    { href: '/admin/products', label: 'Manage Products', icon: Package },
    { href: '/admin/orders', label: 'Manage Orders', icon: ShoppingCart },
    { href: '/admin/users', label: 'Manage Users', icon: Users },
  ];

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="bg-stone-900 dark:bg-stone-950 text-white px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">Admin Panel</p>
          <h1 className="font-display text-3xl font-light">Dashboard</h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Nav */}
        <div className="flex flex-wrap gap-3 mb-8">
          {adminLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2 btn-secondary text-sm py-2"
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map(({ title, value, icon: Icon, color, bg }) => (
            <div key={title} className="card-base p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 ${bg} flex items-center justify-center`}>
                  <Icon size={20} className={color} />
                </div>
                <TrendingUp size={14} className="text-green-500" />
              </div>
              <p className="text-2xl font-bold">{value}</p>
              <p className="text-xs text-stone-400 mt-1">{title}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <div className="card-base">
            <div className="flex items-center justify-between p-5 border-b border-stone-200 dark:border-stone-800">
              <h2 className="font-semibold text-sm uppercase tracking-wide">Recent Orders</h2>
              <Link
                href="/admin/orders"
                className="text-xs text-stone-400 hover:text-stone-600 flex items-center gap-1"
              >
                View all <ArrowUpRight size={12} />
              </Link>
            </div>
            <div className="divide-y divide-stone-100 dark:divide-stone-800">
              {stats.recentOrders.length === 0 ? (
                <p className="p-5 text-sm text-stone-400 text-center">No orders yet</p>
              ) : (
                stats.recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 hover:bg-stone-50 dark:hover:bg-stone-900/50 transition-colors">
                    <div>
                      <p className="text-sm font-medium font-mono">{order.orderNumber}</p>
                      <p className="text-xs text-stone-400">
                        {order.user?.name || order.user?.email}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{formatPrice(order.total)}</p>
                      <span
                        className={`inline-block text-xs px-2 py-0.5 rounded-none font-medium mt-0.5 ${getStatusColor(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Low Stock */}
          <div className="card-base">
            <div className="flex items-center justify-between p-5 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-sm uppercase tracking-wide">Low Stock Alert</h2>
                {stats.lowStockProducts.length > 0 && (
                  <AlertTriangle size={14} className="text-amber-500" />
                )}
              </div>
              <Link
                href="/admin/products"
                className="text-xs text-stone-400 hover:text-stone-600 flex items-center gap-1"
              >
                Manage <ArrowUpRight size={12} />
              </Link>
            </div>
            <div className="divide-y divide-stone-100 dark:divide-stone-800">
              {stats.lowStockProducts.length === 0 ? (
                <p className="p-5 text-sm text-stone-400 text-center">All products are well stocked</p>
              ) : (
                stats.lowStockProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-4"
                  >
                    <div>
                      <p className="text-sm font-medium line-clamp-1">{product.name}</p>
                      <p className="text-xs text-stone-400">{product.sku}</p>
                    </div>
                    <span
                      className={`text-xs font-bold px-2 py-1 ${
                        product.stock === 0
                          ? 'bg-red-100 dark:bg-red-950/30 text-red-700 dark:text-red-400'
                          : 'bg-amber-100 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {product.stock === 0 ? 'Out of stock' : `${product.stock} left`}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Order Status Breakdown */}
          <div className="card-base lg:col-span-2">
            <div className="p-5 border-b border-stone-200 dark:border-stone-800">
              <h2 className="font-semibold text-sm uppercase tracking-wide">Order Status Breakdown</h2>
            </div>
            <div className="p-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
              {['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED'].map(
                (status) => {
                  const count = stats.ordersByStatus.find((s) => s.status === status)?._count.status || 0;
                  return (
                    <div key={status} className="text-center">
                      <p className="text-2xl font-bold">{count}</p>
                      <span className={`text-xs px-2 py-1 inline-block mt-1 ${getStatusColor(status)}`}>
                        {status}
                      </span>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    CONFIRMED: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    PROCESSING: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    SHIPPED: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
    DELIVERED: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    CANCELLED: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    REFUNDED: 'bg-stone-100 text-stone-800 dark:bg-stone-800 dark:text-stone-400',
  };
  return colors[status] || colors.PENDING;
}
