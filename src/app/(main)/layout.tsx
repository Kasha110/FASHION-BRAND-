import '@/styles/globals.css';
import type { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { NoiseOverlay } from '@/components/layout/NoiseOverlay';
import { SmoothScroller } from '@/components/layout/SmoothScroller';

export const metadata: Metadata = {
  title: {
    default: 'NEXUS — Wear the Future',
    template: '%s | NEXUS',
  },
  description: 'Where quantum materials meet human form. Fashion engineered at the molecular level.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'NEXUS — Wear the Future',
    description: 'Where quantum materials meet human form.',
    type: 'website',
  },
};

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-void text-chrome antialiased">
        <SmoothScroller>
          <CustomCursor />
          <NoiseOverlay />
          <Navigation />
          <CartDrawer />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </SmoothScroller>
      </body>
    </html>
  );
}
