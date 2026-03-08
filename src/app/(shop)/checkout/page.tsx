// src/app/(shop)/checkout/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/store/cart.store';
import { useToastStore } from '@/store/toast.store';
import { formatPrice } from '@/utils/format';
import { Shield, Lock, ChevronDown, ChevronUp } from 'lucide-react';

type Step = 'shipping' | 'payment' | 'review';

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { success, error } = useToastStore();
  const [step, setStep] = useState<Step>('shipping');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const subtotal = getTotalPrice();
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const [shippingData, setShippingData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US',
  });

  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          shippingAddress: shippingData,
          paymentMethod: 'Credit Card', // Mocked payment info for now
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to place order');
      }

      const { data } = await response.json();

      setOrderNumber(data.orderNumber);
      clearCart();
      setOrderPlaced(true);
      success('Order placed successfully!');
    } catch (err: any) {
      console.error('Checkout error:', err);
      error(err.message || 'Something went wrong');
    } finally {
      setIsPlacingOrder(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center page-enter">
        <div className="text-5xl mb-6">✓</div>
        <h1 className="font-display text-3xl font-light mb-3">Order Confirmed!</h1>
        <p className="text-stone-500 mb-2">Thank you for your purchase.</p>
        <p className="text-sm font-mono bg-stone-100 dark:bg-stone-800 px-4 py-2 inline-block mb-8">
          {orderNumber}
        </p>
        <p className="text-stone-500 text-sm mb-8">
          A confirmation email has been sent to {shippingData.email}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/profile/orders" className="btn-primary">View Orders</Link>
          <Link href="/products" className="btn-secondary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-light mb-4">Your cart is empty</h1>
        <Link href="/products" className="btn-primary">Shop Now</Link>
      </div>
    );
  }

  const steps: Step[] = ['shipping', 'payment', 'review'];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 page-enter">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <Link href="/" className="font-display text-2xl font-bold">LUXE</Link>
        <div className="flex items-center gap-1 text-xs text-stone-400">
          <Lock size={12} />
          Secure Checkout
        </div>
      </div>

      {/* Steps */}
      <div className="flex items-center gap-2 mb-8">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`flex items-center gap-2 text-sm font-medium ${s === step ? 'text-stone-900 dark:text-stone-50' : i < steps.indexOf(step) ? 'text-stone-400' : 'text-stone-300 dark:text-stone-600'
                }`}
            >
              <span
                className={`w-6 h-6 flex items-center justify-center text-xs border ${s === step
                    ? 'bg-stone-900 dark:bg-stone-50 text-stone-50 dark:text-stone-900 border-stone-900 dark:border-stone-50'
                    : i < steps.indexOf(step)
                      ? 'border-stone-400 text-stone-400'
                      : 'border-stone-200 dark:border-stone-700'
                  }`}
              >
                {i < steps.indexOf(step) ? '✓' : i + 1}
              </span>
              <span className="capitalize hidden sm:block">{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-px w-8 ${i < steps.indexOf(step) ? 'bg-stone-400' : 'bg-stone-200 dark:bg-stone-700'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr,380px] gap-12">
        {/* Form */}
        <div>
          {/* Shipping */}
          {step === 'shipping' && (
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-light">Shipping Information</h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: 'firstName', label: 'First Name', col: 1 },
                  { key: 'lastName', label: 'Last Name', col: 1 },
                  { key: 'email', label: 'Email', col: 2, type: 'email' },
                  { key: 'phone', label: 'Phone', col: 2, type: 'tel' },
                  { key: 'street', label: 'Street Address', col: 2 },
                  { key: 'city', label: 'City', col: 1 },
                  { key: 'state', label: 'State', col: 1 },
                  { key: 'zipCode', label: 'ZIP Code', col: 1 },
                ].map(({ key, label, col, type }) => (
                  <div key={key} className={col === 2 ? 'col-span-2' : ''}>
                    <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">
                      {label}
                    </label>
                    <input
                      type={type || 'text'}
                      value={shippingData[key as keyof typeof shippingData]}
                      onChange={(e) =>
                        setShippingData((d) => ({ ...d, [key]: e.target.value }))
                      }
                      className="input-base"
                      required
                    />
                  </div>
                ))}
              </div>

              <button
                onClick={() => setStep('payment')}
                className="btn-primary w-full sm:w-auto"
                disabled={!shippingData.firstName || !shippingData.email || !shippingData.street}
              >
                Continue to Payment
              </button>
            </div>
          )}

          {/* Payment */}
          {step === 'payment' && (
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-light">Payment Details</h2>

              <div className="card-base p-4 flex items-center gap-2 text-sm text-stone-500">
                <Shield size={16} className="text-green-500" />
                Your payment information is encrypted and secure.
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">
                    Card Number
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={paymentData.cardNumber}
                    maxLength={19}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, '').slice(0, 16);
                      const formatted = v.replace(/(\d{4})(?=\d)/g, '$1 ');
                      setPaymentData((d) => ({ ...d, cardNumber: formatted }));
                    }}
                    className="input-base font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={paymentData.cardName}
                    onChange={(e) => setPaymentData((d) => ({ ...d, cardName: e.target.value }))}
                    className="input-base"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={paymentData.expiry}
                      maxLength={5}
                      onChange={(e) => {
                        const v = e.target.value.replace(/\D/g, '').slice(0, 4);
                        const formatted = v.length > 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v;
                        setPaymentData((d) => ({ ...d, expiry: formatted }));
                      }}
                      className="input-base font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wide text-stone-500 mb-1.5 block">
                      CVV
                    </label>
                    <input
                      type="text"
                      placeholder="123"
                      value={paymentData.cvv}
                      maxLength={4}
                      onChange={(e) => setPaymentData((d) => ({ ...d, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                      className="input-base font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep('shipping')} className="btn-secondary">
                  Back
                </button>
                <button
                  onClick={() => setStep('review')}
                  className="btn-primary flex-1 sm:flex-none"
                  disabled={!paymentData.cardNumber || !paymentData.cardName}
                >
                  Review Order
                </button>
              </div>
            </div>
          )}

          {/* Review */}
          {step === 'review' && (
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-light">Review Order</h2>

              {/* Shipping summary */}
              <div className="card-base p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold uppercase tracking-wide">Shipping To</p>
                  <button onClick={() => setStep('shipping')} className="text-xs text-stone-400 hover:text-stone-600">Edit</button>
                </div>
                <p className="text-sm">{shippingData.firstName} {shippingData.lastName}</p>
                <p className="text-sm text-stone-500">{shippingData.street}, {shippingData.city}, {shippingData.state} {shippingData.zipCode}</p>
                <p className="text-sm text-stone-500">{shippingData.email}</p>
              </div>

              {/* Items */}
              <div className="card-base divide-y divide-stone-100 dark:divide-stone-800">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4">
                    <div className="relative w-16 h-16 bg-stone-100 dark:bg-stone-800 shrink-0 overflow-hidden">
                      {item.product.images[0] && (
                        <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-stone-400">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium shrink-0">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep('payment')} className="btn-secondary" disabled={isPlacingOrder}>Back</button>
                <button onClick={handlePlaceOrder} className="btn-primary flex-1 sm:flex-none" disabled={isPlacingOrder}>
                  {isPlacingOrder ? 'Processing...' : `Place Order · ${formatPrice(total)}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:block">
          {/* Mobile toggle */}
          <button
            onClick={() => setSummaryOpen(!summaryOpen)}
            className="w-full flex items-center justify-between p-4 card-base mb-4 lg:hidden"
          >
            <span className="text-sm font-medium">Order Summary ({items.length} items)</span>
            <div className="flex items-center gap-2">
              <span className="font-semibold">{formatPrice(total)}</span>
              {summaryOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </div>
          </button>

          <div className={`${summaryOpen ? 'block' : 'hidden'} lg:block card-base p-6 space-y-4 lg:sticky lg:top-24`}>
            <h3 className="font-semibold text-sm uppercase tracking-wide mb-4 hidden lg:block">Order Summary</h3>

            <div className="space-y-3 divide-y divide-stone-100 dark:divide-stone-800">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 pt-3 first:pt-0">
                  <div className="relative w-12 h-12 bg-stone-100 dark:bg-stone-800 shrink-0 overflow-hidden">
                    {item.product.images[0] && (
                      <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                    )}
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-stone-500 text-white text-[10px] rounded-full flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium line-clamp-2 leading-snug">{item.product.name}</p>
                  </div>
                  <p className="text-xs font-medium shrink-0">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-stone-100 dark:border-stone-800 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Shipping</span>
                <span className={shipping === 0 ? 'text-green-600' : ''}>
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Tax (8%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2 border-t border-stone-200 dark:border-stone-800">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
