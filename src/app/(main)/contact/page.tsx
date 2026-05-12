'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { cn } from '@/lib/utils/cn';

const topics = ['Order', 'Styling', 'Press', 'General'];

export default function ContactPage() {
  const [topic, setTopic] = useState('General');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 pt-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-electric/20">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6C3BFF" strokeWidth="2">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>
          <h1 className="mt-6 font-editorial text-display-md font-light text-chrome">
            Message Sent
          </h1>
          <p className="mt-4 text-silver">
            We typically respond in &lt; 4 hours during business hours.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left — atmosphere */}
          <ScrollReveal>
            <div className="flex flex-col justify-center">
              <p className="font-mono text-label text-neon">Get in Touch</p>
              <h1 className="mt-4 font-editorial text-display-lg font-light text-chrome">
                Let&apos;s Connect
              </h1>
              <p className="mt-6 max-w-md leading-relaxed text-silver">
                Whether you have a question about an order, want a personal styling session,
                or are looking to feature NEXUS in your publication — we&apos;re here.
              </p>
              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-3 text-sm text-titanium">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  Team available — avg response: 3h 12m
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right — form */}
          <ScrollReveal delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-6 rounded-lg border border-border bg-nebula p-8">
              {/* Topic */}
              <div>
                <label className="font-mono text-label text-titanium">Topic</label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {topics.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={cn(
                        'rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-all',
                        topic === t
                          ? 'border-electric bg-electric/20 text-chrome'
                          : 'border-border text-titanium hover:border-electric/40'
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name */}
              <div>
                <label htmlFor="name" className="font-mono text-label text-titanium">Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  className="mt-2 w-full rounded border border-border bg-void px-4 py-3 text-sm text-chrome outline-none transition-all focus:border-electric"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="font-mono text-label text-titanium">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  className="mt-2 w-full rounded border border-border bg-void px-4 py-3 text-sm text-chrome outline-none transition-all focus:border-electric"
                  placeholder="you@example.com"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="font-mono text-label text-titanium">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  className="mt-2 w-full resize-none rounded border border-border bg-void px-4 py-3 text-sm text-chrome outline-none transition-all focus:border-electric"
                  placeholder="How can we help?"
                />
              </div>

              <Button type="submit" className="w-full" size="lg">
                Send Message
              </Button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
