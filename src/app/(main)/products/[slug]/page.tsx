'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { mockProducts } from '@/lib/mock-data';
import { useCartStore } from '@/store/cart.store';
import { formatCurrency } from '@/lib/utils/format';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { ProductCard } from '@/components/product/ProductCard';
import { cn } from '@/lib/utils/cn';
import { notFound } from 'next/navigation';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = mockProducts.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState('');
  const [currentImage, setCurrentImage] = useState(0);
  const [isAdding, setIsAdding] = useState(false);

  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    setIsAdding(true);
    setTimeout(() => {
      addItem(product, selectedSize, selectedColor);
      setIsAdding(false);
    }, 600);
  };

  const recommendations = mockProducts.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Breadcrumb */}
        <p className="font-mono text-[11px] uppercase tracking-wider text-titanium">
          NEXUS / {product.collection} / {product.slug.toUpperCase()}
        </p>

        {/* Main layout */}
        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          {/* Gallery */}
          <div className="sticky top-24 space-y-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-nebula">
              <Image
                src={product.images[currentImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={cn(
                    'relative h-16 w-16 overflow-hidden rounded border-2 transition-all',
                    currentImage === i ? 'border-electric' : 'border-border hover:border-silver'
                  )}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info panel */}
          <div className="pb-20">
            <h1 className="font-editorial text-display-md font-light text-chrome">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mt-4 flex items-center gap-3">
              <span className="text-2xl font-medium text-gradient-chrome">
                {formatCurrency(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-lg text-aurora line-through">
                  {formatCurrency(product.compareAtPrice)}
                </span>
              )}
            </div>

            <p className="mt-6 leading-relaxed text-silver">{product.description}</p>

            {/* Color selector */}
            <div className="mt-8">
              <p className="font-mono text-label text-titanium">Color — {selectedColor}</p>
              <div className="mt-3 flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => setSelectedColor(color.name)}
                    className={cn(
                      'h-8 w-8 rounded-full border-2 transition-all',
                      selectedColor === color.name
                        ? 'border-electric shadow-[0_0_12px_rgba(108,59,255,0.4)]'
                        : 'border-border hover:border-silver'
                    )}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-8">
              <p className="font-mono text-label text-titanium">Size</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size.label}
                    onClick={() => size.available && setSelectedSize(size.label)}
                    disabled={!size.available}
                    className={cn(
                      'flex h-10 min-w-[44px] items-center justify-center rounded border px-3 font-mono text-xs transition-all',
                      selectedSize === size.label
                        ? 'border-electric bg-electric text-white'
                        : size.available
                          ? 'border-border text-silver hover:border-electric/50'
                          : 'cursor-not-allowed border-border/50 text-titanium/40 line-through'
                    )}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Stock */}
            {product.inventory < 5 && (
              <p className="mt-4 flex items-center gap-2 font-mono text-xs text-aurora">
                <span className="h-2 w-2 animate-pulse rounded-full bg-aurora" />
                Only {product.inventory} left in stock
              </p>
            )}

            {/* Add to Cart */}
            <div className="mt-8">
              <Button
                onClick={handleAddToCart}
                disabled={!selectedSize || isAdding}
                size="lg"
                className="w-full"
              >
                {isAdding ? (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    Added ✓
                  </motion.span>
                ) : !selectedSize ? (
                  'Select a Size'
                ) : (
                  'Add to Cart'
                )}
              </Button>
            </div>

            {/* Trust signals */}
            <div className="mt-6 flex flex-wrap gap-4">
              {['Free Returns', 'Authenticity Guaranteed', 'Carbon Neutral'].map((signal) => (
                <span key={signal} className="flex items-center gap-1.5 font-mono text-[10px] text-titanium">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  {signal}
                </span>
              ))}
            </div>

            {/* Details accordion (simplified) */}
            <div className="mt-12 space-y-0 divide-y divide-border border-y border-border">
              {[
                { title: 'Materials & Care', content: product.materials.join(', ') },
                { title: 'Shipping & Returns', content: 'Free shipping on orders over $500. Free returns within 30 days.' },
                { title: 'Sustainability', content: 'Carbon neutral shipping. Recycled packaging. Living wage manufacturing.' },
              ].map((section) => (
                <details key={section.title} className="group py-4">
                  <summary className="flex cursor-pointer items-center justify-between font-mono text-xs uppercase tracking-wider text-silver hover:text-chrome">
                    {section.title}
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="transition-transform group-open:rotate-180"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-titanium">{section.content}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <section className="mt-20 pb-20">
          <ScrollReveal>
            <h2 className="font-editorial text-display-md font-light text-chrome">
              Complete the Look
            </h2>
          </ScrollReveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recommendations.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.1}>
                <ProductCard product={p} />
              </ScrollReveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
