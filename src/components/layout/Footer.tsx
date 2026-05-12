import Link from 'next/link';

const footerLinks = [
  {
    title: 'Shop',
    links: [
      { label: 'Collections', href: '/collections' },
      { label: 'New Arrivals', href: '/collections?sort=newest' },
      { label: 'Sale', href: '/collections?sale=true' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Careers', href: '/careers' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Shipping', href: '/shipping' },
      { label: 'Returns', href: '/returns' },
      { label: 'Size Guide', href: '/size-guide' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-obsidian">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="font-editorial text-3xl font-light tracking-wider text-chrome">
              NEXUS
            </Link>
            <p className="mt-4 text-sm text-titanium">
              Wear the Future.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-label uppercase text-silver">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-titanium transition-colors hover:text-chrome"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="font-mono text-xs text-titanium">
            &copy; {new Date().getFullYear()} NEXUS. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-titanium transition-colors hover:text-chrome" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="#" className="text-titanium transition-colors hover:text-chrome" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4l11.733 16h4.267l-11.733-16zM4 20l6.768-6.768M13.232 10.768L20 4" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
