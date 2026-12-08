import type { Metadata } from 'next';
import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
} from '@/config/business';
import { resolveMediaUrl } from '@/lib/media';
import { hasAddress, pickLocale } from '@/lib/utils';
import type { Locale, MenuCategorySlug, MenuItem } from '@/types';

const DAY_SCHEMA_MAP: Record<string, string> = {
  monday: 'https://schema.org/Monday',
  tuesday: 'https://schema.org/Tuesday',
  wednesday: 'https://schema.org/Wednesday',
  thursday: 'https://schema.org/Thursday',
  friday: 'https://schema.org/Friday',
  saturday: 'https://schema.org/Saturday',
  sunday: 'https://schema.org/Sunday',
};

export function getSiteBaseUrl(
  config: BusinessConfig = defaultBusinessConfig
): string {
  return config.websiteDomain.replace(/\/+$/, '');
}

export function buildLocaleUrl(
  locale: Locale,
  path: string = '',
  config: BusinessConfig = defaultBusinessConfig
): string {
  const cleanPath = path ? (path.startsWith('/') ? path : `/${path}`) : '';
  return `${getSiteBaseUrl(config)}/${locale}${cleanPath}`;
}

export function buildPageMetadata({
  locale,
  path = '',
  title,
  description,
  image,
  keywords,
  config = defaultBusinessConfig,
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  image?: string;
  keywords?: string;
  config?: BusinessConfig;
}): Metadata {
  const canonicalUrl = buildLocaleUrl(locale, path, config);
  const enUrl = buildLocaleUrl('en', path, config);
  const taUrl = buildLocaleUrl('ta', path, config);
  const ogImage = resolveMediaUrl(image || config.ogImagePath);

  return {
    title,
    description,
    keywords: keywords ? keywords.split(',').map((k) => k.trim()).filter(Boolean) : undefined,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        ta: taUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'ta' ? 'ta_IN' : 'en_IN',
      alternateLocale: locale === 'ta' ? ['en_IN'] : ['ta_IN'],
      url: canonicalUrl,
      siteName: pickLocale(config.name, locale),
      title,
      description,
      images: ogImage
        ? [
            {
              url: ogImage,
              width: 1200,
              height: 675,
              alt: `${pickLocale(config.name, locale)} — ${title}`,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export function buildWebSiteJsonLd(
  locale: Locale,
  config: BusinessConfig = defaultBusinessConfig
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${getSiteBaseUrl(config)}/#website`,
    url: buildLocaleUrl(locale, '', config),
    name: pickLocale(config.name, locale),
    description: pickLocale(config.description, locale),
    inLanguage: locale === 'ta' ? 'ta-IN' : 'en-IN',
  };
}

export function buildRestaurantJsonLd(
  locale: Locale,
  config: BusinessConfig = defaultBusinessConfig
) {
  const baseUrl = getSiteBaseUrl(config);
  const sameAs = [
    config.social.instagram,
    config.social.facebook,
    config.social.youtube,
    config.maps.googleBusinessProfileUrl,
  ]
    .map((u) => u.trim())
    .filter(Boolean);

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${baseUrl}/#restaurant`,
    name: pickLocale(config.name, locale),
    alternateName: locale === 'en' ? config.name.ta : config.name.en,
    description: pickLocale(config.description, locale),
    url: buildLocaleUrl(locale, '', config),
    logo: resolveMediaUrl(config.logoPath),
    image: [
      resolveMediaUrl('/images/restaurant/hero-banana-leaf.jpg'),
      resolveMediaUrl('/images/fish-fry/signature-fish-fry.jpg'),
      resolveMediaUrl('/images/veg-meals/veg-meals.jpg'),
      resolveMediaUrl('/images/non-veg-meals/non-veg-meals.jpg'),
    ],
    servesCuisine: 'South Indian',
    hasMenu: buildLocaleUrl(locale, '/menu', config),
  };

  if (config.contact.phone.trim()) {
    schema.telephone = config.contact.phone.trim();
  }

  if (config.priceRange) {
    schema.priceRange = config.priceRange;
  }

  if (config.maps.googleMapsUrl.trim()) {
    schema.hasMap = config.maps.googleMapsUrl.trim();
  }

  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  if (hasAddress(config)) {
    const postalAddress: Record<string, string> = {
      '@type': 'PostalAddress',
      addressCountry: config.address.country || 'IN',
    };
    if (config.address.street.trim()) {
      postalAddress.streetAddress = config.address.street.trim();
    } else if (config.address.fullAddress[locale].trim()) {
      postalAddress.streetAddress = config.address.fullAddress[locale].trim();
    }
    if (config.address.locality.trim() || config.address.city.trim()) {
      postalAddress.addressLocality =
        config.address.locality.trim() || config.address.city.trim();
    }
    if (config.address.state.trim()) {
      postalAddress.addressRegion = config.address.state.trim();
    }
    if (config.address.postalCode.trim()) {
      postalAddress.postalCode = config.address.postalCode.trim();
    }
    schema.address = postalAddress;
  }

  if (config.geo.latitude !== null && config.geo.longitude !== null) {
    schema.geo = {
      '@type': 'GeoCoordinates',
      latitude: config.geo.latitude,
      longitude: config.geo.longitude,
    };
  }

  const openingHours = config.hours.schedule
    .filter((entry) => !entry.isClosed && entry.open && entry.close)
    .map((entry) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: DAY_SCHEMA_MAP[entry.day],
      opens: entry.open,
      closes: entry.close,
    }));

  if (openingHours.length > 0) {
    schema.openingHoursSpecification = openingHours;
  }

  return schema;
}

const SECTION_LABELS: Record<MenuCategorySlug, { en: string; ta: string }> = {
  breakfast: { en: 'Breakfast', ta: 'காலை உணவு' },
  'veg-meals': { en: 'Vegetarian Meals', ta: 'சைவ மதிய உணவு' },
  'non-veg-meals': { en: 'Non-Vegetarian Meals', ta: 'அசைவ மதிய உணவு' },
  'side-dishes': { en: 'Side Dishes', ta: 'சைட் டிஷ்கள்' },
  'signature-specials': { en: 'Signature Specials', ta: 'ஸ்பெஷல் உணவுகள்' },
};

export function buildMenuJsonLd(
  locale: Locale,
  items: MenuItem[],
  config: BusinessConfig = defaultBusinessConfig
) {
  const grouped = new Map<MenuCategorySlug, MenuItem[]>();
  for (const item of items) {
    const existing = grouped.get(item.category) ?? [];
    existing.push(item);
    grouped.set(item.category, existing);
  }

  const hasMenuSection = Array.from(grouped.entries()).map(([category, list]) => ({
    '@type': 'MenuSection',
    name: SECTION_LABELS[category][locale],
    hasMenuItem: list.map((item) => {
      const menuItemSchema: Record<string, unknown> = {
        '@type': 'MenuItem',
        name: pickLocale(item.name, locale),
        description: pickLocale(item.description, locale),
        image: resolveMediaUrl(item.image),
        suitableForDiet:
          item.foodType === 'veg'
            ? 'https://schema.org/VegetarianDiet'
            : undefined,
      };
      if (item.price !== null) {
        menuItemSchema.offers = {
          '@type': 'Offer',
          price: item.price,
          priceCurrency: 'INR',
          availability: item.isAvailable
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
        };
      }
      return menuItemSchema;
    }),
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${pickLocale(config.name, locale)} — ${
      locale === 'ta' ? 'உணவு மெனு' : 'Food Menu'
    }`,
    url: buildLocaleUrl(locale, '/menu', config),
    inLanguage: locale === 'ta' ? 'ta-IN' : 'en-IN',
    hasMenuSection,
  };
}

export function buildBreadcrumbJsonLd(
  locale: Locale,
  crumbs: Array<{ name: string; path: string }>,
  config: BusinessConfig = defaultBusinessConfig
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: buildLocaleUrl(locale, crumb.path, config),
    })),
  };
}
