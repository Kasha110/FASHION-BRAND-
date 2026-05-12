import { mockCollections } from '@/lib/mock-data';
import { ProductCard } from '@/components/product/ProductCard';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
  params: { slug: string };
}

export function generateMetadata({ params }: Props): Metadata {
  const collection = mockCollections.find((c) => c.slug === params.slug);
  return {
    title: collection?.name || 'Collection',
    description: collection?.description,
  };
}

export default function CollectionPage({ params }: Props) {
  const collection = mockCollections.find((c) => c.slug === params.slug);

  if (!collection) {
    notFound();
  }

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="px-6 pb-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-label text-neon">{collection.products.length} Pieces</p>
          <h1 className="mt-2 font-editorial text-display-xl font-light text-chrome">
            {collection.name}
          </h1>
          <p className="mt-4 max-w-xl text-silver">
            {collection.description}
          </p>
        </div>
      </section>

      {/* Products grid */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collection.products.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 0.08}>
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
