import Link from 'next/link';

import { Mark, Wordmark } from '@/components/Brand';
import { NAV_ITEMS } from '@/components/site';
import { getSiteConfig } from '@/lib/content';

export default function SiteFooter() {
  const { site } = getSiteConfig();

  return (
    <footer className="mt-20 border-t rule sm:mt-24">
      <div className="mx-auto flex max-w-page flex-col gap-4 px-4 py-8 text-working text-muted sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="flex min-h-(--target) items-center gap-1.5 self-start rounded-sm text-ink lg:self-auto" aria-label="Ishaan Rajiv, home">
          <Mark className="h-4 w-4" />
          <Wordmark className="text-lg leading-none" />
        </Link>

        <ul className="flex flex-wrap gap-x-6">
          {NAV_ITEMS.map((item) => (
            <li key={item.path}>
              <Link href={item.path} className="quiet-link">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={site.contact.github} target="_blank" rel="noopener noreferrer" className="quiet-link">
              GitHub
            </a>
          </li>
          <li>
            <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer" className="quiet-link">
              LinkedIn
            </a>
          </li>
        </ul>

        <p>
          © {new Date().getFullYear()} {site.name} · Built with Next.js, TypeScript and coffee
        </p>
      </div>
    </footer>
  );
}
