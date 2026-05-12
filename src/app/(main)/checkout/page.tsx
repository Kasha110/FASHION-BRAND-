'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCartStore } from '@/store/cart.store';
import { formatCurrency } from '@/lib/utils/format';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

const steps = ['Contact', 'Shipping', 'Payment', 'Review'];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const total = totalPrice();

  if (isComplete) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 pt-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-electric/20">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#6C3BFF" strokeWidth="2">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>
          <h1 className="mt-8 font-editorial text-display-md font-light text-chrome">
            Order Confirmed
          </h1>
          <p className="mt-4 text-silver">
            Your order is being prepared. Check your email for confirmation.
          </p>
          <Link href="/collections">
            <Button className="mt-8" size="lg">Continue Shopping</Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 pt-24 text-center">
        <div>
          <h1 className="font-editorial text-display-md font-light text-chrome">Nothing to checkout</h1>
          <Link href="/collections">
            <Button className="mt-6">Browse Collections</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="font-editorial text-display-md font-light text-chrome">Checkout</h1>

        {/* Progress */}
        <div className="mt-8 flex items-center gap-2">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-mono ${
                i <= currentStep ? 'border-electric bg-electric text-white' : 'border-border text-titanium'
              }`}>
                {i + 1}
              </div>
              <span className={`font-mono text-xs uppercase tracking-wider ${
                i <= currentStep ? 'text-chrome' : 'text-titanium'
              }`}>
                {step}
              </span>
              {i < steps.length - 1 && <div className="mx-2 h-px w-8 bg-border" />}
            </div>
          ))}
        </div>

        {/* Form area */}
        <div className="mt-12 grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="space-y-6 rounded-lg border border-border bg-nebula p-6">
              {currentStep === 0 && (
                <>
                  <h2 className="font-mono text-label text-titanium">Contact Information</h2>
                  <input type="email" placeholder="Email" className="w-full rounded border border-border bg-void px-4 py-3 text-sm text-chrome outline-none focus:border-electric" />
                  <input type="tel" placeholder="Phone (optional)" className="w-full rounded border border-border bg-void px-4 py-3 text-sm text-chrome outline-none focus:border-electric" />
                </>
              )}
              {currentStep === 1 && (
                <>
                  <h2 className="font-mono text-label text-titanium">Shipping Address</h2>
                  <input type="text" placeholder="Full Name" className="w-full rounded border border-border bg-void px-4 py-3 text-sm text-chrome outline-none focus:border-electric" />
                  <input type="text" placeholder="Address" className="w-full rounded border border-border bg-void px-4 py-3 text-sm text-chrome outline-none focus:border-electric" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="City" className="rounded border border-border bg-void px-4 py-3 text-sm text-chrome outline-none focus:border-electric" />
                    <input type="text" placeholder="Zip Code" className="rounded border border-border bg-void px-4 py-3 text-sm text-chrome outline-none focus:border-electric" />
                  </div>
                </>
              )}
              {currentStep === 2 && (
                <>
                  <h2 className="font-mono text-label text-titanium">Payment (Stripe Integration)</h2>
                  <div className="rounded border border-border bg-void p-6 text-center">
                    <p className="text-sm text-titanium">Stripe Elements will render here when configured.</p>
                    <p className="mt-2 font-mono text-[10px] text-titanium">Add STRIPE_PUBLISHABLE_KEY to enable.</p>
                  </div>
                </>
              )}
              {currentStep === 3 && (
                <>
                  <h2 className="font-mono text-label text-titanium">Review Order</h2>
                  <p className="text-sm text-silver">
                    {items.length} item{items.length > 1 ? 's' : ''} — {formatCurrency(total)}
                  </p>
                </>
              )}

              <div className="flex justify-between pt-4">
                {currentStep > 0 && (
                  <Button variant="ghost" onClick={() => setCurrentStep(currentStep - 1)}>
                    Back
                  </Button>
                )}
                <Button
                  className="ml-auto"
                  onClick={() => {
                    if (currentStep < steps.length - 1) {
                      setCurrentStep(currentStep + 1);
                    } else {
                      clearCart();
                      setIsComplete(true);
                    }
                  }}
                >
                  {currentStep === steps.length - 1 ? 'Place Order' : 'Continue'}
                </Button>
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="rounded-lg border border-border bg-nebula p-6">
              <h3 className="font-mono text-label text-titanium">Order Summary</h3>
              <div className="mt-4 space-y-3">
                {items.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className="flex justify-between text-sm">
                    <span className="text-silver">{item.product.name} x{item.quantity}</span>
                    <span className="text-chrome">{formatCurrency(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 border-t border-border pt-4">
                <div className="flex justify-between">
                  <span className="text-silver">Total</span>
                  <span className="text-lg font-medium text-chrome">{formatCurrency(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
