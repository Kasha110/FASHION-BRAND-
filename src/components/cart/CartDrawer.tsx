'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cart.store';
import { formatCurrency } from '@/lib/utils/format';
import { Button } from '@/components/ui/Button';

const FREE_SHIPPING_THRESHOLD = 500;

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCartStore();
  const total = totalPrice();
  const shippingProgress = Math.min(total / FREE_SHIPPING_THRESHOLD, 1);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-void/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-obsidian shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="font-editorial text-xl text-chrome">Your Cart</h2>
              <button
                onClick={closeCart}
                className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-galaxy"
                aria-label="Close cart"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Free shipping progress */}
            {total < FREE_SHIPPING_THRESHOLD && items.length > 0 && (
              <div className="border-b border-border px-6 py-3">
                <p className="font-mono text-[11px] text-silver">
                  {formatCurrency(FREE_SHIPPING_THRESHOLD - total)} away from free shipping
                </p>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-galaxy">
                  <motion.div
                    className="h-full rounded-full bg-grad-electric"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: shippingProgress }}
                    style={{ transformOrigin: 'left' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="h-16 w-16 rounded-full bg-galaxy" />
                  <p className="mt-4 font-editorial text-xl italic text-silver">Your cart awaits.</p>
                  <Link href="/collections" onClick={closeCart}>
                    <Button className="mt-6" variant="ghost" size="sm">
                      Explore Collections
                    </Button>
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={`${item.product.id}-${item.size}-${item.color}`}
                      className="flex gap-4 rounded-lg border border-border p-3"
                    >
                      <div className="relative h-20 w-16 flex-shrink-0 overflow-hidden rounded">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between">
                          <div>
                            <p className="text-sm font-medium text-chrome">{item.product.name}</p>
                            <p className="mt-0.5 font-mono text-[10px] text-titanium">
                              {item.color} / {item.size}
                            </p>
                          </div>
                          <button
                            onClick={() => removeItem(item.product.id, item.size, item.color)}
                            className="text-titanium transition-colors hover:text-aurora"
                            aria-label="Remove item"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                            </svg>
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                              className="flex h-6 w-6 items-center justify-center rounded border border-border text-xs hover:border-electric"
                            >
                              -
                            </button>
                            <span className="font-mono text-xs text-chrome">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                              className="flex h-6 w-6 items-center justify-center rounded border border-border text-xs hover:border-electric"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-sm text-chrome">
                            {formatCurrency(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border px-6 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-silver">Subtotal</span>
                  <span className="text-lg font-medium text-chrome">{formatCurrency(total)}</span>
                </div>
                <p className="mt-1 font-mono text-[10px] text-titanium">
                  Taxes calculated at checkout
                </p>
                <Link href="/checkout" onClick={closeCart}>
                  <Button className="mt-4 w-full" size="lg">
                    Checkout
                  </Button>
                </Link>
                {/* Payment icons */}
                <div className="mt-3 flex items-center justify-center gap-3 text-titanium">
                  <span className="font-mono text-[10px]">Visa</span>
                  <span className="font-mono text-[10px]">MC</span>
                  <span className="font-mono text-[10px]">Amex</span>
                  <span className="font-mono text-[10px]">Apple Pay</span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
