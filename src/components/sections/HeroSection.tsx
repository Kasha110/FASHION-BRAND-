'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

const HeroScene = dynamic(
  () => import('@/components/3d/HeroScene').then((mod) => ({ default: mod.HeroScene })),
  { ssr: false }
);

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <HeroScene />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-grad-hero" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono text-label text-neon"
        >
          SS2026 — QUANTUM SERIES
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 font-editorial text-display-2xl font-light leading-[0.85] tracking-tight text-chrome"
        >
          Wear the
          <br />
          <span className="text-gradient-electric">Future</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-md text-silver"
        >
          Where quantum materials meet human form. Fashion engineered at the molecular level.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex gap-4"
        >
          <MagneticButton>
            <Link href="/collections">
              <Button size="lg">Explore Collection</Button>
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link href="/about">
              <Button variant="ghost" size="lg">Our Story</Button>
            </Link>
          </MagneticButton>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-titanium">Scroll</span>
            <svg width="16" height="24" viewBox="0 0 16 24" fill="none" className="text-titanium">
              <path d="M8 4v16M8 20l-4-4M8 20l4-4" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
