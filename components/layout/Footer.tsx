import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, ExternalLink, MapPin, Phone, Utensils } from 'lucide-react';
import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
} from '@/config/business';
import type { Dictionary } from '@/lib/dictionary';
import { resolveMediaUrl } from '@/lib/media';
import {
  buildTelHref,
  getFormattedAddress,
  hasAddress,
  hasGoogleMapsUrl,
  hasPhone,
  pickLocale,
} from '@/lib/utils';
import type { Locale } from '@/types';

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
  config?: BusinessConfig;
}

export function Footer({
  locale,
  dict,
  config = defaultBusinessConfig,
}: FooterProps) {
  const year = new Date().getFullYear();
  const address = getFormattedAddress(locale, config);
  const workingHours = pickLocale(config.hours.displayWorkingHours, locale);

  const socialLinks = [
    { label: 'Instagram', url: config.social.instagram.trim() },
    { label: 'Facebook', url: config.social.facebook.trim() },
    { label: 'YouTube', url: config.social.youtube.trim() },
  ].filter((item) => Boolean(item.url));

  const hasAnyContactData =
    hasAddress(config) ||
    hasPhone(config) ||
    Boolean(workingHours) ||
    hasGoogleMapsUrl(config) ||
    socialLinks.length > 0;

  return (
    <footer className="border-t border-gold/30 bg-maroon-dark pb-20 text-cream md:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href={`/${locale}`} className="inline-flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-gold/60 bg-cream">
                <Image
                  src={resolveMediaUrl(config.logoPath)}
                  alt={`${config.name.en} logo`}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-heading text-lg font-bold text-white">
                  {config.name.en}
                </p>
                <p className="font-tamil text-sm text-gold-light">
                  {config.name.ta}
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-cream/80">
              {pickLocale(config.description, locale)}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-heading text-base font-semibold text-gold-light">
              {dict.footer.quickLinks}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/85">
              <li>
                <Link href={`/${locale}`} className="hover:text-gold-light">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/menu`} className="hover:text-gold-light">
                  {dict.nav.menu}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/gallery`} className="hover:text-gold-light">
                  {dict.nav.gallery}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-gold-light">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-gold-light">
                  {dict.nav.contact}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/privacy-policy`}
                  className="hover:text-gold-light"
                >
                  {dict.nav.privacyPolicy}
                </Link>
              </li>
            </ul>
          </div>

          {/* Menu Categories */}
          <div>
            <h2 className="font-heading text-base font-semibold text-gold-light">
              {dict.footer.menuCategories}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/85">
              <li>
                <Link href={`/${locale}/breakfast`} className="hover:text-gold-light">
                  {dict.nav.breakfast}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/veg-meals`} className="hover:text-gold-light">
                  {dict.nav.vegMeals}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/non-veg-meals`}
                  className="hover:text-gold-light"
                >
                  {dict.nav.nonVegMeals}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/fish-fry`} className="hover:text-gold-light">
                  {dict.nav.fishFry}
                </Link>
              </li>
            </ul>
          </div>

          {/* Address, Phone, Hours, Maps, Social */}
          <div className="space-y-3">
            <h2 className="font-heading text-base font-semibold text-gold-light">
              {dict.footer.contactInfo}
            </h2>

            {hasAnyContactData ? (
              <>
                {hasAddress(config) && (
                  <p className="flex items-start gap-2.5 text-sm text-cream/85">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{address}</span>
                  </p>
                )}

                {hasPhone(config) && (
                  <p className="flex items-center gap-2.5 text-sm text-cream/85">
                    <Phone
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <a
                      href={buildTelHref(config.contact.phone)}
                      className="hover:text-gold-light"
                    >
                      {config.contact.phone}
                    </a>
                  </p>
                )}

                {workingHours && (
                  <p className="flex items-start gap-2.5 text-sm text-cream/85">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{workingHours}</span>
                  </p>
                )}

                {hasGoogleMapsUrl(config) && (
                  <p className="pt-1">
                    <a
                      href={config.maps.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-light hover:underline"
                    >
                      <span>{dict.footer.googleMapsLink}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </p>
                )}

                {socialLinks.length > 0 && (
                  <div className="pt-2">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gold-light">
                      {dict.footer.followUs}
                    </p>
                    <div className="flex flex-wrap gap-2 text-sm">
                      {socialLinks.map((social) => (
                        <a
                          key={social.label}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-gold/30 px-3 py-1 text-xs text-cream hover:border-gold hover:text-gold-light"
                        >
                          {social.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-3 text-sm text-cream/85">
                <p className="flex items-center gap-2">
                  <Utensils className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    {pickLocale(config.category, locale)} •{' '}
                    {pickLocale(config.foodCategory, locale)}
                  </span>
                </p>
                <p className="text-xs leading-relaxed text-cream/75">
                  {dict.locationSection.detailsPending}
                </p>
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold text-gold-light transition-colors hover:bg-white/10"
                >
                  <span>{dict.nav.contact}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-gold/20 pt-6 text-center text-xs text-cream/75 sm:flex-row sm:text-left">
          <p>
            © {year} {pickLocale(config.name, locale)}. {dict.footer.rightsReserved}
          </p>
          <p>
            {dict.footer.developedBy}{' '}
            <a
              href={config.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-light hover:underline"
            >
              {config.developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
