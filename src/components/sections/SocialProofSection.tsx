'use client';

import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const metrics = [
  { value: 47000, label: 'Pieces Delivered', suffix: '+' },
  { value: 4.9, label: 'Average Rating', suffix: '/5.0' },
  { value: 127, label: 'Countries', suffix: '' },
  { value: 94, label: 'Repeat Customers', suffix: '%' },
];

const reviews = [
  {
    text: '"NEXUS isn\'t fashion — it\'s a statement of temporal defiance. The Quantum Weave jacket is architectural perfection."',
    author: 'Aria M.',
    location: 'Tokyo',
  },
  {
    text: '"I\'ve never felt fabric like this. The Neural Silk drape moves like water and glows like starlight."',
    author: 'Kai R.',
    location: 'Berlin',
  },
  {
    text: '"Worth every cent. The engineering is visible in every seam. This is what luxury should feel like in 2026."',
    author: 'Zhen L.',
    location: 'New York',
  },
];

export function SocialProofSection() {
  return (
    <section className="section-padding mx-auto max-w-7xl px-6">
      {/* Metrics */}
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {metrics.map((metric, i) => (
          <ScrollReveal key={metric.label} delay={i * 0.1}>
            <div className="text-center">
              <p className="font-editorial text-display-md font-light text-chrome">
                <CountUp target={metric.value} suffix={metric.suffix} />
              </p>
              <p className="mt-2 font-mono text-label text-titanium">{metric.label}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Reviews */}
      <div className="mt-20 grid gap-6 md:grid-cols-3">
        {reviews.map((review, i) => (
          <ScrollReveal key={review.author} delay={i * 0.12}>
            <div className="glass-light rounded-xl p-8">
              <p className="font-editorial text-lg italic leading-relaxed text-silver">
                {review.text}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-electric/20" />
                <div>
                  <p className="text-sm font-medium text-chrome">{review.author}</p>
                  <p className="font-mono text-[11px] text-titanium">{review.location}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
