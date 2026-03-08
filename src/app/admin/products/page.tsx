// src/app/admin/products/page.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Plus, Pencil, Trash2, Search, Package, X, Upload } from 'lucide-react';
import { formatPrice } from '@/utils/format';
import { useToastStore } from '@/store/toast.store';

// Mock data - replace with real API calls
const mockProducts = [
  {
    id: '1',
    name: 'Premium Leather Tote Bag',
    sku: 'LTB-001',
    price: 285,
    stock: 8,
    category: 'Accessories',
    active: true,
    images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=100'],
  },
  {
    id: '2',
    name: 'Silk Evening Blouse',
    sku: 'SEB-002',
    price: 145,
    stock: 0,
    category: 'Clothing',
    active: true,
    images: [],
  },
  {
    id: '3',
    name: 'Marble Coffee Table',
    sku: 'MCT-003',
    price: 599,
    stock: 3,
    category: 'Home',
    active: false,
    images: [],
  },
];

type Product = (typeof mockProducts)[0];

interface ProductFormData {
  name: string;
  sku: string;
  price: string;
  comparePrice: string;
  stock: string;
  description: string;
  category: string;
  featured: boolean;
  active: boolean;
  tags: string;
}

const defaultForm: ProductFormData = {
  name: '',
  sku: '',
  price: '',
  comparePrice: '',
  stock: '',
  description: '',
  category: '',
  featured: false,
  active: true,
  tags: '',
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState(mockProducts);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductFormData>(defaultForm);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { success, error } = useToastStore();

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const openCreateModal = () => {
    setEditingProduct(null);
    setForm(defaultForm);
    setShowModal(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      sku: product.sku,
      price: String(product.price),
      comparePrice: '',
      stock: String(product.stock),
      description: '',
      category: product.category,
      featured: false,
      active: product.active,
      tags: '',
    });
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts((ps) =>
        ps.map((p) =>
          p.id === editingProduct.id
            ? {
                ...p,
                name: form.name,
                sku: form.sku,
                price: Number(form.price),
                stock: Number(form.stock),
                category: form.category,
                active: form.active,
              }
            : p
        )
      );
      success('Product updated successfully');
    } else {
      setProducts((ps) => [
        {
          id: String(Date.now()),
          name: form.name,
          sku: form.sku,
          price: Number(form.price),
          stock: Number(form.stock),
          category: form.category,
          active: form.active,
          images: [],
        },
        ...ps,
      ]);
      success('Product created successfully');
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setProducts((ps) => ps.filter((p) => p.id !== id));
    setDeleteId(null);
    success('Product deleted');
  };

  const toggleActive = (id: string) => {
    setProducts((ps) =>
      ps.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 page-enter">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">Admin</p>
          <h1 className="font-display text-3xl font-light">Products</h1>
        </div>
        <button onClick={openCreateModal} className="btn-primary">
          <Plus size={16} /> Add Product
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          type="text"
          placeholder="Search by name or SKU..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-base pl-10"
        />
      </div>

      {/* Stats bar */}
      <div className="flex gap-6 text-sm text-stone-500 mb-4">
        <span>{products.length} total</span>
        <span className="text-green-600">{products.filter((p) => p.active).length} active</span>
        <span className="text-red-600">{products.filter((p) => p.stock === 0).length} out of stock</span>
      </div>

      {/* Table */}
      <div className="card-base overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/50">
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Product
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wide text-stone-500 hidden sm:table-cell">
                  SKU
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wide text-stone-500 hidden md:table-cell">
                  Category
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Price
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Stock
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold uppercase tracking-wide text-stone-500 hidden sm:table-cell">
                  Status
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-stone-400 text-sm">
                    <Package size={32} className="mx-auto mb-2 opacity-30" />
                    No products found
                  </td>
                </tr>
              ) : (
                filtered.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-stone-50 dark:hover:bg-stone-900/50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 bg-stone-100 dark:bg-stone-800 shrink-0 overflow-hidden hidden sm:block">
                          {product.images[0] ? (
                            <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                          ) : (
                            <Package size={16} className="absolute inset-0 m-auto text-stone-400" />
                          )}
                        </div>
                        <span className="text-sm font-medium line-clamp-1">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm font-mono text-stone-500 hidden sm:table-cell">
                      {product.sku}
                    </td>
                    <td className="px-4 py-3 text-sm text-stone-500 hidden md:table-cell">
                      {product.category}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-right">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`text-xs font-bold ${
                          product.stock === 0
                            ? 'text-red-600'
                            : product.stock <= 5
                            ? 'text-amber-600'
                            : 'text-green-600'
                        }`}
                      >
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center hidden sm:table-cell">
                      <button
                        onClick={() => toggleActive(product.id)}
                        className={`text-xs px-2 py-1 font-medium transition-colors ${
                          product.active
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                            : 'bg-stone-100 dark:bg-stone-800 text-stone-500'
                        }`}
                      >
                        {product.active ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(product)}
                          className="p-1.5 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors text-stone-400 hover:text-stone-600"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => setDeleteId(product.id)}
                          className="p-1.5 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors text-stone-400 hover:text-red-600"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative card-base w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 z-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-semibold">
                {editingProduct ? 'Edit Product' : 'New Product'}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">Product Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="input-base"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">SKU</label>
                  <input
                    type="text"
                    value={form.sku}
                    onChange={(e) => setForm((f) => ({ ...f, sku: e.target.value }))}
                    className="input-base font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">Category</label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    className="input-base"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">Price *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={form.price}
                    onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                    className="input-base"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">Compare Price</label>
                  <input
                    type="number"
                    step="0.01"
                    value={form.comparePrice}
                    onChange={(e) => setForm((f) => ({ ...f, comparePrice: e.target.value }))}
                    className="input-base"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">Stock</label>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
                    className="input-base"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">Description</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="input-base resize-none"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">Images</label>
                <div className="border-2 border-dashed border-stone-300 dark:border-stone-700 p-6 text-center hover:border-stone-400 transition-colors cursor-pointer">
                  <Upload size={24} className="mx-auto mb-2 text-stone-400" />
                  <p className="text-sm text-stone-400">
                    Drag & drop images or <span className="text-stone-700 dark:text-stone-300 font-medium">browse</span>
                  </p>
                  <p className="text-xs text-stone-400 mt-1">PNG, JPG up to 10MB</p>
                  <input type="file" accept="image/*" multiple className="hidden" />
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={form.tags}
                  onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
                  placeholder="leather, handcrafted, premium"
                  className="input-base"
                />
              </div>

              {/* Toggles */}
              <div className="flex gap-6">
                {[
                  { key: 'active', label: 'Active' },
                  { key: 'featured', label: 'Featured' },
                ].map(({ key, label }) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={form[key as keyof ProductFormData] as boolean}
                        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.checked }))}
                        className="sr-only"
                      />
                      <div
                        className={`w-10 h-5 rounded-full transition-colors ${
                          form[key as keyof ProductFormData]
                            ? 'bg-stone-900 dark:bg-stone-50'
                            : 'bg-stone-300 dark:bg-stone-700'
                        }`}
                      >
                        <div
                          className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white dark:bg-stone-900 transition-transform ${
                            form[key as keyof ProductFormData] ? 'translate-x-5' : ''
                          }`}
                        />
                      </div>
                    </div>
                    <span className="text-sm">{label}</span>
                  </label>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary flex-1">
                  {editingProduct ? 'Update Product' : 'Create Product'}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteId(null)} />
          <div className="relative card-base w-full max-w-sm p-6 z-10 text-center">
            <Trash2 size={32} className="mx-auto mb-4 text-red-500" />
            <h3 className="font-display text-xl font-semibold mb-2">Delete Product?</h3>
            <p className="text-sm text-stone-500 mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => handleDelete(deleteId)} className="flex-1 bg-red-600 text-white py-3 text-sm font-semibold uppercase tracking-wide hover:bg-red-700 transition-colors">
                Delete
              </button>
              <button onClick={() => setDeleteId(null)} className="btn-secondary flex-1">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
