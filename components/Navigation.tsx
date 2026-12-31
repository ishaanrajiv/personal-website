'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Mark, Wordmark } from '@/components/Brand';
import ThemeToggle from '@/components/ThemeToggle';
import { CloseIcon, MenuIcon } from '@/components/icons';
import { NAV_ITEMS } from '@/components/site';

function isActivePath(pathname: string, path: string): boolean {
  if (path === '/') {
    return pathname === '/';
  }

  return pathname.startsWith(path);
}

export default function Navigation(): React.JSX.Element {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b rule bg-paper">
      <nav className="mx-auto flex h-14 max-w-page items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" onClick={close} className="flex min-h-(--target) items-center gap-1.5 rounded-sm" aria-label="Ishaan Rajiv, home">
          <Mark className="h-[1.125rem] w-[1.125rem]" />
          <Wordmark className="text-[1.25rem] leading-none" />
        </Link>

        <div className="flex items-center gap-1">
          <ul className="mr-2 hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(pathname, item.path);

              return (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    aria-current={active ? 'page' : undefined}
                    className={`flex h-(--control) items-center rounded-control px-3 text-subheadline transition-colors ${
                      active ? 'bg-press font-semibold text-ink' : 'text-muted hover:bg-hover hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <ThemeToggle />

          <button
            type="button"
            className="icon-button md:hidden"
            onClick={() => setIsOpen((current) => !current)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-b rule bg-paper md:hidden"
      >
        <ul className="mx-auto max-w-page px-1 py-2 sm:px-3">
          {NAV_ITEMS.map((item) => {
            const active = isActivePath(pathname, item.path);

            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  onClick={close}
                  aria-current={active ? 'page' : undefined}
                  className={`flex h-12 items-center rounded-control px-3 transition-colors ${
                    active ? 'bg-press font-semibold text-ink' : 'text-muted hover:bg-hover hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
