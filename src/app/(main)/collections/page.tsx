import { mockCollections, mockProducts } from '@/lib/mock-data';
import { ProductCard } from '@/components/product/ProductCard';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Collections',
  description: 'Explore our curated collections of quantum-engineered fashion.',
};

export default function CollectionsPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="px-6 pb-16">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-editorial text-display-xl font-light text-chrome">
            Collections
          </h1>
          <p className="mt-4 max-w-xl text-silver">
            Each collection represents a chapter in our ongoing exploration of what fashion becomes when physics is the design tool.
          </p>
        </div>
      </section>

      {/* Collections */}
      {mockCollections.map((collection) => (
        <section key={collection.id} className="mx-auto max-w-7xl px-6 pb-20">
          <ScrollReveal>
            <div className="mb-8 flex items-end justify-between border-b border-border pb-4">
              <div>
                <p className="font-mono text-label text-neon">{collection.products.length} Pieces</p>
                <h2 className="mt-1 font-editorial text-display-md font-light text-chrome">
                  {collection.name}
                </h2>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {collection.products.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 0.08}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </section>
      ))}

      {/* All products fallback */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <ScrollReveal>
          <h2 className="mb-8 font-editorial text-display-md font-light text-chrome">
            All Products
          </h2>
        </ScrollReveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockProducts.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 0.06}>
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
