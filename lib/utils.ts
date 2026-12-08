import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
  type LocalizedText,
} from '@/config/business';
import type { Locale } from '@/types';

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function pickLocale(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.en;
}

export function hasPhone(config: BusinessConfig = defaultBusinessConfig): boolean {
  return config.contact.phone.trim().length > 0;
}

export function hasWhatsApp(
  config: BusinessConfig = defaultBusinessConfig
): boolean {
  return config.contact.whatsapp.trim().length > 0;
}

export function hasGoogleMapsUrl(
  config: BusinessConfig = defaultBusinessConfig
): boolean {
  return config.maps.googleMapsUrl.trim().length > 0;
}

export function hasGoogleMapsEmbed(
  config: BusinessConfig = defaultBusinessConfig
): boolean {
  return config.maps.googleMapsEmbedUrl.trim().length > 0;
}

export function hasGoogleReviewUrl(
  config: BusinessConfig = defaultBusinessConfig
): boolean {
  return (
    config.maps.googleReviewUrl.trim().length > 0 ||
    config.maps.googleBusinessProfileUrl.trim().length > 0
  );
}

export function getGoogleReviewTarget(
  config: BusinessConfig = defaultBusinessConfig
): string {
  return (
    config.maps.googleReviewUrl.trim() ||
    config.maps.googleBusinessProfileUrl.trim()
  );
}

export function getGoogleProfileTarget(
  config: BusinessConfig = defaultBusinessConfig
): string {
  return (
    config.maps.googleBusinessProfileUrl.trim() ||
    config.maps.googleMapsUrl.trim()
  );
}

export function hasAddress(
  config: BusinessConfig = defaultBusinessConfig
): boolean {
  const { street, locality, city, fullAddress } = config.address;
  return Boolean(
    fullAddress.en.trim() ||
      fullAddress.ta.trim() ||
      street.trim() ||
      locality.trim() ||
      city.trim()
  );
}

export function getFormattedAddress(
  locale: Locale,
  config: BusinessConfig = defaultBusinessConfig
): string {
  const { fullAddress, street, locality, city, district, state, postalCode } =
    config.address;
  const direct = fullAddress[locale].trim() || fullAddress.en.trim();
  if (direct) return direct;

  const parts = [street, locality, city, district, state, postalCode]
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.join(', ');
}

export function getLocationLabel(
  locale: Locale,
  config: BusinessConfig = defaultBusinessConfig
): string {
  const locality = config.address.locality.trim();
  const city = config.address.city.trim();
  if (locality && city && locality !== city) {
    return `${locality}, ${city}`;
  }
  return locality || city || (locale === 'ta' ? '' : '');
}

export function buildTelHref(phone: string): string {
  const sanitized = phone.replace(/[^\d+]/g, '');
  return sanitized ? `tel:${sanitized}` : '';
}

export function buildWhatsAppHref(whatsapp: string, message?: string): string {
  const digits = whatsapp.replace(/\D/g, '');
  if (!digits) return '';
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function formatInrPrice(price: number | null): string | null {
  if (price === null || Number.isNaN(price)) return null;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}
