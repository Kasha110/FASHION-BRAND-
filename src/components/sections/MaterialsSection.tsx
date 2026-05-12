'use client';

import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { TextScramble } from '@/components/animations/TextScramble';

const materials = [
  {
    name: 'Quantum Weave',
    description: 'Nano-fiber composite that adapts to temperature differentials in real-time.',
    specs: ['Adaptive thermal regulation', 'Self-repairing fiber matrix', 'Weight: 180g/m²'],
  },
  {
    name: 'Liquid Chrome',
    description: 'Mirror-finish polymer coating that maintains flexibility at sub-zero temps.',
    specs: ['99.2% reflectance', 'Flex temp: -40°C', 'UV resistant'],
  },
  {
    name: 'Bio-Ceramic',
    description: 'Lab-grown ceramic fibers bonded at molecular level for structural rigidity.',
    specs: ['3x stronger than steel', 'Biodegradable core', 'Carbon neutral'],
  },
  {
    name: 'Neural Silk',
    description: 'Lab-grown silk with embedded luminescent threading that captures ambient light.',
    specs: ['Bioluminescent', 'Zero-waste production', 'Hypoallergenic'],
  },
];

export function MaterialsSection() {
  return (
    <section className="section-padding bg-obsidian">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal>
          <p className="font-mono text-label text-neon">Innovation</p>
          <h2 className="mt-2 font-editorial text-display-lg font-light text-chrome">
            Materials from Tomorrow
          </h2>
        </ScrollReveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {materials.map((mat, i) => (
            <ScrollReveal key={mat.name} delay={i * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-lg border border-border bg-nebula p-6 transition-all duration-500 hover:border-electric/40 hover:shadow-[0_0_40px_rgba(108,59,255,0.08)]">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-electric/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative">
                  <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-electric">
                    <TextScramble text={mat.name} />
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-silver">
                    {mat.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {mat.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-center gap-2 font-mono text-[11px] text-titanium"
                      >
                        <span className="h-1 w-1 rounded-full bg-neon" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
