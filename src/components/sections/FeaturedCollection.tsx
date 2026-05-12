'use client';

import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { ProductCard } from '@/components/product/ProductCard';
import { mockProducts } from '@/lib/mock-data';

export function FeaturedCollection() {
  const featured = mockProducts.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="section-padding mx-auto max-w-7xl px-6">
      <ScrollReveal>
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="font-mono text-label text-neon">Featured</p>
            <h2 className="mt-2 font-editorial text-display-lg font-light text-chrome">
              Quantum Series
            </h2>
          </div>
          <a
            href="/collections/quantum-series"
            className="hidden font-mono text-xs uppercase tracking-widest text-silver transition-colors hover:text-chrome md:block"
          >
            View All →
          </a>
        </div>
      </ScrollReveal>

      {/* Asymmetric grid */}
      <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
        {featured.map((product, i) => (
          <ScrollReveal
            key={product.id}
            delay={i * 0.1}
            className={
              i === 0
                ? 'md:col-span-2 md:row-span-2'
                : ''
            }
          >
            <ProductCard product={product} large={i === 0} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
