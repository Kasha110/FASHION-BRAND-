import { ScrollReveal } from '@/components/animations/ScrollReveal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'The story of NEXUS — where quantum materials meet human form.',
};

const timeline = [
  { year: '2023', event: 'NEXUS founded in a quantum materials lab in Zurich.' },
  { year: '2024', event: 'First collection "Genesis" sells out in 47 minutes.' },
  { year: '2025', event: 'Expansion to 127 countries. 50,000th piece delivered.' },
  { year: '2026', event: 'Quantum Series launches. The future arrives.' },
];

export default function AboutPage() {
  return (
    <div className="pt-24">
      {/* Manifesto */}
      <section className="mx-auto max-w-4xl px-6 py-20">
        <ScrollReveal>
          <p className="font-mono text-label text-neon">Our Story</p>
        </ScrollReveal>
        <ScrollReveal>
          <h1 className="mt-6 font-editorial text-display-xl font-light italic leading-[1.05] text-chrome">
            We don&apos;t design clothes.
            <br />
            We engineer{' '}
            <span className="text-gradient-electric">experiences</span>{' '}
            for the body.
          </h1>
        </ScrollReveal>
        <ScrollReveal>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-silver">
            NEXUS exists at the intersection of quantum material science and human desire. Every piece
            begins not in a design studio, but in a laboratory — where fibers are grown, not woven;
            where finishes are engineered at the atomic level; where the boundary between technology
            and beauty dissolves completely.
          </p>
        </ScrollReveal>
        <ScrollReveal>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-silver">
            We believe fashion should be a declaration of temporal defiance. Not inspired by the
            future — built from it.
          </p>
        </ScrollReveal>
      </section>

      {/* Timeline */}
      <section className="border-t border-border section-padding">
        <div className="mx-auto max-w-4xl px-6">
          <ScrollReveal>
            <h2 className="font-editorial text-display-lg font-light text-chrome">
              Timeline
            </h2>
          </ScrollReveal>
          <div className="mt-12 space-y-8">
            {timeline.map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 0.1}>
                <div className="flex gap-8 border-l border-electric/30 pl-8">
                  <span className="font-mono text-lg text-electric">{item.year}</span>
                  <p className="text-silver">{item.event}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-obsidian section-padding">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal>
            <h2 className="font-editorial text-display-lg font-light text-chrome">
              Our Principles
            </h2>
          </ScrollReveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { title: 'Material Science First', desc: 'Every fabric is engineered, not selected from a catalog. We grow our materials.' },
              { title: 'Carbon Negative', desc: 'We offset 150% of our emissions. Packaging is algae-based and fully compostable.' },
              { title: 'Limited by Design', desc: 'We produce fewer pieces at higher quality. When they sell out, they exist only in memory.' },
            ].map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.1}>
                <div className="rounded-lg border border-border bg-nebula p-8">
                  <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-electric">
                    {value.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-silver">{value.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
