'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Globe, MapPin, Menu, X } from 'lucide-react';
import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
} from '@/config/business';
import { trackEvent } from '@/lib/analytics';
import type { Dictionary } from '@/lib/dictionary';
import { resolveMediaUrl } from '@/lib/media';
import { cn, hasGoogleMapsUrl } from '@/lib/utils';
import type { Locale } from '@/types';

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
  config?: BusinessConfig;
}

export function Header({
  locale,
  dict,
  config = defaultBusinessConfig,
}: HeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [mobileOpen, setMobileOpen] = useState(false);

  const otherLocale: Locale = locale === 'en' ? 'ta' : 'en';
  const switchedPath = pathname.replace(
    new RegExp(`^/${locale}(?=/|$)`),
    `/${otherLocale}`
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/breakfast`, label: dict.nav.breakfast },
    { href: `/${locale}/veg-meals`, label: dict.nav.vegMeals },
    { href: `/${locale}/non-veg-meals`, label: dict.nav.nonVegMeals },
    { href: `/${locale}/fish-fry`, label: dict.nav.fishFry },
    { href: `/${locale}/menu`, label: dict.nav.menu },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-maroon/12 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand Logo + Dual-Language Title */}
        <Link
          href={`/${locale}`}
          className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-gold/60 bg-cream shadow-sm sm:h-11 sm:w-11">
            <Image
              src={resolveMediaUrl(config.logoPath)}
              alt={`${config.name.en} logo`}
              fill
              sizes="44px"
              priority
              className="object-cover"
            />
          </div>
          <div className="whitespace-nowrap leading-tight">
            <span className="block font-heading text-base font-bold text-maroon">
              {config.name.en}
            </span>
            <span className="block font-tamil text-xs font-semibold text-ink-muted">
              {config.name.ta}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 xl:flex"
        >
          {navLinks.map((link) => {
            const isActive =
              link.href === `/${locale}`
                ? pathname === `/${locale}` || pathname === `/${locale}/`
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'whitespace-nowrap rounded-full px-2 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon 2xl:px-3 2xl:text-[13px]',
                  isActive
                    ? 'bg-maroon text-white shadow-sm'
                    : 'text-ink hover:bg-maroon/10 hover:text-maroon'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={switchedPath}
            hrefLang={otherLocale}
            onClick={() =>
              trackEvent('change_language', {
                from: locale,
                to: otherLocale,
              })
            }
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-maroon/25 bg-white px-3 text-xs font-semibold text-maroon transition-colors hover:bg-maroon/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
            aria-label={
              locale === 'en' ? 'Switch to Tamil' : 'Switch to English'
            }
          >
            <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{dict.nav.switchLanguage}</span>
          </Link>

          {hasGoogleMapsUrl(config) ? (
            <a
              href={config.maps.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('click_directions', { locale, placement: 'header' })
              }
              className="hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-3.5 text-xs font-semibold text-ink shadow-sm transition-colors hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon sm:inline-flex"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{dict.nav.getDirections}</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title={dict.common.unavailableContact}
              className="hidden h-9 shrink-0 cursor-not-allowed items-center gap-1.5 whitespace-nowrap rounded-full border border-ink/15 bg-ink/5 px-3.5 text-xs font-semibold text-ink/55 sm:inline-flex"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{dict.nav.getDirections}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-maroon/20 bg-white text-maroon transition-colors hover:bg-maroon/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Hamburger Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-maroon/10 bg-cream px-4 py-4 shadow-lg xl:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="grid gap-1 sm:grid-cols-2"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === `/${locale}`
                  ? pathname === `/${locale}` || pathname === `/${locale}/`
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-maroon text-white'
                      : 'text-ink hover:bg-maroon/10 hover:text-maroon'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href={`/${locale}/gallery`}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-ink hover:bg-maroon/10 hover:text-maroon"
            >
              {dict.nav.gallery}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
