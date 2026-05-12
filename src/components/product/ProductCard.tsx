'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product';
import { formatCurrency } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';

interface ProductCardProps {
  product: Product;
  large?: boolean;
}

export function ProductCard({ product, large = false }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`} className="group block h-full">
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'relative h-full overflow-hidden rounded-lg border border-border bg-nebula transition-all duration-500',
          'hover:border-electric/40 hover:shadow-[0_0_40px_rgba(108,59,255,0.1)]'
        )}
      >
        {/* Image */}
        <div className={cn('relative overflow-hidden', large ? 'aspect-[3/4]' : 'aspect-[3/4]')}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes={large ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
          />
          {/* Hover second image */}
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name} alternate`}
              fill
              className="absolute inset-0 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              sizes={large ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
            />
          )}

          {/* Quick Add on hover */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full transition-transform duration-400 group-hover:translate-y-0">
            <div className="bg-electric/90 px-4 py-3 text-center font-mono text-xs uppercase tracking-widest text-white backdrop-blur-sm">
              Quick Add
            </div>
          </div>

          {/* Badges */}
          {product.inventory < 5 && (
            <span className="absolute left-3 top-3 rounded bg-aurora/90 px-2 py-1 font-mono text-[10px] uppercase text-white">
              Only {product.inventory} left
            </span>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-titanium">
            {product.collection}
          </p>
          <h3 className="mt-1 text-sm font-medium text-chrome">{product.name}</h3>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-sm font-medium text-chrome">
              {formatCurrency(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-aurora line-through">
                {formatCurrency(product.compareAtPrice)}
              </span>
            )}
          </div>

          {/* Color swatches */}
          <div className="mt-3 flex gap-1.5">
            {product.colors.map((color) => (
              <span
                key={color.hex}
                className="h-3 w-3 rounded-full border border-border"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
