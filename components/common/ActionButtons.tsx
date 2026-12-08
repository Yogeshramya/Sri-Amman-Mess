'use client';

import {
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
} from '@/config/business';
import { trackEvent } from '@/lib/analytics';
import {
  buildTelHref,
  buildWhatsAppHref,
  cn,
  getGoogleReviewTarget,
  hasGoogleMapsUrl,
  hasGoogleReviewUrl,
  hasPhone,
  hasWhatsApp,
} from '@/lib/utils';
import type { Locale } from '@/types';

interface BaseButtonProps {
  label: string;
  locale: Locale;
  config?: BusinessConfig;
  placement?: string;
  className?: string;
  unavailableTitle?: string;
  variant?: 'primary' | 'secondary' | 'gold' | 'outline' | 'dark' | 'leaf';
  surface?: 'light' | 'dark';
  showIcon?: boolean;
}

const VARIANT_CLASSES: Record<
  NonNullable<BaseButtonProps['variant']>,
  string
> = {
  primary:
    'bg-maroon text-white hover:bg-maroon-dark focus-visible:ring-maroon shadow-sm',
  secondary:
    'bg-white text-maroon border border-maroon/25 hover:bg-cream-dark focus-visible:ring-maroon',
  gold: 'bg-gold text-ink font-semibold hover:bg-gold-light focus-visible:ring-gold shadow-sm',
  outline:
    'border border-gold/60 text-cream hover:bg-white/10 focus-visible:ring-gold',
  dark: 'bg-maroon-dark text-cream hover:bg-maroon focus-visible:ring-gold',
  leaf: 'bg-leaf text-white hover:bg-leaf-dark focus-visible:ring-leaf shadow-sm',
};

const BASE_BTN_CLASSES =
  'inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

function getDisabledClasses(surface: 'light' | 'dark'): string {
  return surface === 'dark'
    ? 'inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold border border-cream/25 bg-white/10 text-cream/70 cursor-not-allowed'
    : 'inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold border border-ink/15 bg-ink/5 text-ink/55 cursor-not-allowed';
}

export function CallButton({
  label,
  locale,
  config = defaultBusinessConfig,
  placement = 'section',
  className,
  unavailableTitle = 'Contact number not yet published',
  variant = 'secondary',
  surface = 'light',
  showIcon = true,
}: BaseButtonProps) {
  if (!hasPhone(config)) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title={unavailableTitle}
        className={cn(getDisabledClasses(surface), className)}
      >
        {showIcon && <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />}
        <span>{label}</span>
      </button>
    );
  }

  return (
    <a
      href={buildTelHref(config.contact.phone)}
      onClick={() => trackEvent('click_call', { locale, placement })}
      className={cn(BASE_BTN_CLASSES, VARIANT_CLASSES[variant], className)}
    >
      {showIcon && <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </a>
  );
}

export function DirectionsButton({
  label,
  locale,
  config = defaultBusinessConfig,
  placement = 'section',
  className,
  unavailableTitle = 'Google Maps link not yet published',
  variant = 'gold',
  surface = 'light',
  showIcon = true,
}: BaseButtonProps) {
  if (!hasGoogleMapsUrl(config)) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title={unavailableTitle}
        className={cn(getDisabledClasses(surface), className)}
      >
        {showIcon && <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />}
        <span>{label}</span>
      </button>
    );
  }

  return (
    <a
      href={config.maps.googleMapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('click_directions', { locale, placement })}
      className={cn(BASE_BTN_CLASSES, VARIANT_CLASSES[variant], className)}
    >
      {showIcon && <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </a>
  );
}

export function WhatsAppButton({
  label,
  locale,
  config = defaultBusinessConfig,
  placement = 'section',
  className,
  unavailableTitle = 'WhatsApp number not yet published',
  variant = 'leaf',
  surface = 'light',
  showIcon = true,
  prefillMessage,
}: BaseButtonProps & { prefillMessage?: string }) {
  if (!hasWhatsApp(config)) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title={unavailableTitle}
        className={cn(getDisabledClasses(surface), className)}
      >
        {showIcon && (
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        <span>{label}</span>
      </button>
    );
  }

  return (
    <a
      href={buildWhatsAppHref(config.contact.whatsapp, prefillMessage)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('click_whatsapp', { locale, placement })}
      className={cn(BASE_BTN_CLASSES, VARIANT_CLASSES[variant], className)}
    >
      {showIcon && (
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span>{label}</span>
    </a>
  );
}

export function GoogleReviewsButton({
  label,
  locale,
  config = defaultBusinessConfig,
  placement = 'reviews',
  className,
  unavailableTitle = 'Google Reviews link not yet published',
  variant = 'primary',
  surface = 'light',
}: BaseButtonProps) {
  if (!hasGoogleReviewUrl(config)) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title={unavailableTitle}
        className={cn(getDisabledClasses(surface), className)}
      >
        <Star className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <a
      href={getGoogleReviewTarget(config)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('click_google_reviews', { locale, placement })}
      className={cn(BASE_BTN_CLASSES, VARIANT_CLASSES[variant], className)}
    >
      <Star className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    </a>
  );
}
