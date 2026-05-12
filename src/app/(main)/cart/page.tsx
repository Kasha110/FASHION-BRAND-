'use client';

import { useCartStore } from '@/store/cart.store';
import { formatCurrency } from '@/lib/utils/format';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import Link from 'next/link';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();
  const total = totalPrice();

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
        <h1 className="font-editorial text-display-md font-light text-chrome">Your Cart is Empty</h1>
        <p className="mt-4 text-silver">Discover our collections and find something extraordinary.</p>
        <Link href="/collections">
          <Button className="mt-8" size="lg">Explore Collections</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="font-editorial text-display-md font-light text-chrome">Your Cart</h1>

        <div className="mt-10 space-y-4">
          {items.map((item) => (
            <div
              key={`${item.product.id}-${item.size}-${item.color}`}
              className="flex gap-6 rounded-lg border border-border bg-nebula p-4"
            >
              <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden rounded">
                <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between">
                  <div>
                    <p className="text-sm font-medium text-chrome">{item.product.name}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-titanium">
                      {item.color} / {item.size}
                    </p>
                  </div>
                  <span className="text-sm text-chrome">{formatCurrency(item.product.price * item.quantity)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                      className="flex h-7 w-7 items-center justify-center rounded border border-border text-xs hover:border-electric"
                    >
                      -
                    </button>
                    <span className="font-mono text-sm text-chrome">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded border border-border text-xs hover:border-electric"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id, item.size, item.color)}
                    className="font-mono text-[10px] uppercase text-titanium hover:text-aurora"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-10 rounded-lg border border-border bg-nebula p-6">
          <div className="flex items-center justify-between text-lg">
            <span className="text-silver">Subtotal</span>
            <span className="font-medium text-chrome">{formatCurrency(total)}</span>
          </div>
          <p className="mt-1 font-mono text-[10px] text-titanium">Shipping & taxes calculated at checkout</p>
          <Link href="/checkout">
            <Button className="mt-6 w-full" size="lg">Proceed to Checkout</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
