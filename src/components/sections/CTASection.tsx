'use client';

import { motion } from 'framer-motion';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export function CTASection() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-void">
      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-[600px] w-[600px] rounded-full bg-electric/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-neon/5 blur-[100px]" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-editorial text-display-xl font-light italic leading-[0.9] text-chrome"
        >
          The future doesn&apos;t wait.
          <br />
          <span className="text-gradient-electric">Neither should you.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <MagneticButton>
            <Link href="/collections">
              <Button size="lg">Explore Collection</Button>
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link href="/contact">
              <Button variant="ghost" size="lg">Book a Styling Session</Button>
            </Link>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
