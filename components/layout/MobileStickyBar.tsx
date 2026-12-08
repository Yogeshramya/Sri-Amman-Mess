'use client';

import Link from 'next/link';
import { Home, MapPin, MessageCircle, Phone, UtensilsCrossed } from 'lucide-react';
import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
} from '@/config/business';
import { trackEvent } from '@/lib/analytics';
import type { Dictionary } from '@/lib/dictionary';
import {
  buildTelHref,
  buildWhatsAppHref,
  hasGoogleMapsUrl,
  hasPhone,
  hasWhatsApp,
} from '@/lib/utils';
import type { Locale } from '@/types';

interface MobileStickyBarProps {
  locale: Locale;
  dict: Dictionary;
  config?: BusinessConfig;
}

export function MobileStickyBar({
  locale,
  dict,
  config = defaultBusinessConfig,
}: MobileStickyBarProps) {
  const itemClass =
    'flex min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-medium text-ink transition-colors hover:text-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-maroon';
  const disabledClass =
    'flex min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-medium text-ink/45 cursor-not-allowed';

  return (
    <nav
      aria-label="Mobile quick actions"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-maroon/15 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(33,26,21,0.08)] backdrop-blur-md md:hidden"
    >
      <div className="flex items-stretch justify-around">
        <Link href={`/${locale}`} className={itemClass}>
          <Home className="h-4 w-4 shrink-0 text-maroon" aria-hidden="true" />
          <span className="max-w-full truncate">{dict.nav.home}</span>
        </Link>

        <Link
          href={`/${locale}/menu`}
          onClick={() => trackEvent('view_menu', { locale, placement: 'sticky_bar' })}
          className={itemClass}
        >
          <UtensilsCrossed
            className="h-4 w-4 shrink-0 text-maroon"
            aria-hidden="true"
          />
          <span className="max-w-full truncate">{dict.nav.menu}</span>
        </Link>

        {hasPhone(config) ? (
          <a
            href={buildTelHref(config.contact.phone)}
            onClick={() => trackEvent('click_call', { locale, placement: 'sticky_bar' })}
            className={itemClass}
          >
            <Phone className="h-4 w-4 shrink-0 text-maroon" aria-hidden="true" />
            <span className="max-w-full truncate">{dict.nav.call}</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            title={dict.common.unavailableContact}
            className={disabledClass}
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="max-w-full truncate">{dict.nav.call}</span>
          </button>
        )}

        {hasGoogleMapsUrl(config) ? (
          <a
            href={config.maps.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('click_directions', { locale, placement: 'sticky_bar' })
            }
            className={itemClass}
          >
            <MapPin className="h-4 w-4 shrink-0 text-maroon" aria-hidden="true" />
            <span className="max-w-full truncate">{dict.nav.directions}</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            title={dict.common.unavailableContact}
            className={disabledClass}
          >
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="max-w-full truncate">{dict.nav.directions}</span>
          </button>
        )}

        {hasWhatsApp(config) ? (
          <a
            href={buildWhatsAppHref(config.contact.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('click_whatsapp', { locale, placement: 'sticky_bar' })
            }
            className={itemClass}
          >
            <MessageCircle
              className="h-4 w-4 shrink-0 text-leaf"
              aria-hidden="true"
            />
            <span className="max-w-full truncate">{dict.nav.whatsapp}</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            title={dict.common.unavailableContact}
            className={disabledClass}
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="max-w-full truncate">{dict.nav.whatsapp}</span>
          </button>
        )}
      </div>
    </nav>
  );
}
