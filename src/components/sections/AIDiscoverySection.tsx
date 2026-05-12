'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { ProductCard } from '@/components/product/ProductCard';
import { mockProducts } from '@/lib/mock-data';
import { cn } from '@/lib/utils/cn';

const moodTags = ['Dark', 'Structured', 'Fluid', 'Oversized', 'Minimal', 'Bold', 'Technical', 'Editorial'];

export function AIDiscoverySection() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [results, setResults] = useState<typeof mockProducts>([]);
  const [isLoading, setIsLoading] = useState(false);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag].slice(0, 3)
    );
  };

  const discover = () => {
    if (selectedTags.length === 0) return;
    setIsLoading(true);

    // Simulate AI matching with mock data
    setTimeout(() => {
      const matched = mockProducts.filter((p) =>
        p.tags.some((t) => selectedTags.map((s) => s.toLowerCase()).includes(t))
      ).slice(0, 3);
      setResults(matched.length > 0 ? matched : mockProducts.slice(0, 3));
      setIsLoading(false);
    }, 1200);
  };

  return (
    <section className="section-padding bg-obsidian">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal>
          <div className="text-center">
            <p className="font-mono text-label text-neon">AI-Powered</p>
            <h2 className="mt-2 font-editorial text-display-lg font-light text-chrome">
              What Are You Searching For?
            </h2>
            <p className="mt-4 text-silver">Select up to 3 mood tags and let our AI find your perfect match.</p>
          </div>
        </ScrollReveal>

        {/* Mood tags */}
        <ScrollReveal>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {moodTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={cn(
                  'rounded-full border px-5 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-300',
                  selectedTags.includes(tag)
                    ? 'border-electric bg-electric/20 text-chrome shadow-[0_0_20px_rgba(108,59,255,0.2)]'
                    : 'border-border text-titanium hover:border-electric/40 hover:text-silver'
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Discover button */}
        {selectedTags.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <button
              onClick={discover}
              className="rounded-full bg-electric px-8 py-3 font-mono text-xs uppercase tracking-widest text-white transition-all hover:bg-plasma hover:shadow-[0_0_30px_rgba(108,59,255,0.4)]"
            >
              Discover Matches
            </button>
          </motion.div>
        )}

        {/* Results */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            {isLoading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid gap-4 md:grid-cols-3"
              >
                {[1, 2, 3].map((i) => (
                  <div key={i} className="shimmer aspect-[3/4] rounded-lg bg-galaxy" />
                ))}
              </motion.div>
            )}

            {!isLoading && results.length > 0 && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid gap-4 md:grid-cols-3"
              >
                {results.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
