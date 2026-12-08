import type { FoodType, GalleryCategory, MenuCategorySlug } from '@/types';
import type { DayOfWeek } from '@/config/business';

const VALID_MENU_CATEGORIES: MenuCategorySlug[] = [
  'breakfast',
  'veg-meals',
  'non-veg-meals',
  'side-dishes',
  'signature-specials',
];

const VALID_GALLERY_CATEGORIES: Array<Exclude<GalleryCategory, 'all'>> = [
  'breakfast',
  'meals',
  'fish-fry',
  'side-dishes',
  'restaurant',
];

const VALID_DAYS: DayOfWeek[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

const VALID_SEO_ROUTES = [
  'home',
  'breakfast',
  'veg-meals',
  'non-veg-meals',
  'fish-fry',
  'menu',
  'about',
  'gallery',
  'contact',
] as const;

export type SeoRouteKey = (typeof VALID_SEO_ROUTES)[number];

export function asTrimmedString(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function asBoolean(value: unknown, fallback = false): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

export function asNumberOrNull(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function validateLocalizedRequired(
  obj: unknown,
  fieldLabel: string
): { en: string; ta: string } {
  if (!obj || typeof obj !== 'object') {
    throw new Error(`${fieldLabel} must include English and Tamil text.`);
  }
  const record = obj as Record<string, unknown>;
  const en = asTrimmedString(record.en, 1000);
  const ta = asTrimmedString(record.ta, 1000);
  if (!en || !ta) {
    throw new Error(`${fieldLabel} requires both English (en) and Tamil (ta) values.`);
  }
  return { en, ta };
}

export function validateMenuItemPayload(body: unknown) {
  if (!body || typeof body !== 'object') {
    throw new Error('Invalid menu item payload.');
  }
  const b = body as Record<string, unknown>;

  const name = validateLocalizedRequired(b.name, 'Name');
  const description = validateLocalizedRequired(b.description, 'Description');
  const imageAlt = validateLocalizedRequired(b.imageAlt, 'Image alt text');

  const category = asTrimmedString(b.category, 40) as MenuCategorySlug;
  if (!VALID_MENU_CATEGORIES.includes(category)) {
    throw new Error('Invalid menu category.');
  }

  const foodType = asTrimmedString(b.foodType, 20) as FoodType;
  if (foodType !== 'veg' && foodType !== 'non-veg') {
    throw new Error('Invalid food type (must be veg or non-veg).');
  }

  const rawSlug = asTrimmedString(b.slug, 80) || slugify(name.en);
  if (!rawSlug) {
    throw new Error('A valid slug is required.');
  }

  const image = asTrimmedString(b.image, 500);
  if (!image) {
    throw new Error('Image path or URL is required.');
  }

  const price = asNumberOrNull(b.price);
  if (price !== null && (price < 0 || price > 100000)) {
    throw new Error('Price must be a non-negative INR value.');
  }

  const sortOrder = asNumberOrNull(b.sortOrder) ?? 0;

  return {
    id: asTrimmedString(b.id, 80) || rawSlug,
    slug: rawSlug,
    name,
    description,
    category,
    foodType,
    price,
    image,
    imageAlt,
    isAvailable: asBoolean(b.isAvailable, true),
    isFeatured: asBoolean(b.isFeatured, false),
    isSignature: asBoolean(b.isSignature, false),
    isPublished: asBoolean(b.isPublished, true),
    sortOrder,
  };
}

export function validateCategoryPayload(body: unknown) {
  if (!body || typeof body !== 'object') {
    throw new Error('Invalid category payload.');
  }
  const b = body as Record<string, unknown>;

  const slug = asTrimmedString(b.slug, 40);
  if (!['breakfast', 'veg-meals', 'non-veg-meals', 'fish-fry'].includes(slug)) {
    throw new Error('Invalid category slug.');
  }

  const menuFilter = asTrimmedString(b.menuFilter, 40) as MenuCategorySlug;
  if (!VALID_MENU_CATEGORIES.includes(menuFilter)) {
    throw new Error('Invalid menuFilter.');
  }

  const title = validateLocalizedRequired(b.title, 'Title');
  const description = validateLocalizedRequired(b.description, 'Description');
  const imageAlt = validateLocalizedRequired(b.imageAlt, 'Image alt text');
  const image = asTrimmedString(b.image, 500);
  if (!image) {
    throw new Error('Category image is required.');
  }

  const foodType = asTrimmedString(b.foodType, 20);
  if (!['veg', 'non-veg', 'both'].includes(foodType)) {
    throw new Error('Invalid foodType.');
  }

  return {
    id: asTrimmedString(b.id, 80) || `cat-${slug}`,
    slug: slug as 'breakfast' | 'veg-meals' | 'non-veg-meals' | 'fish-fry',
    menuFilter,
    href: asTrimmedString(b.href, 120) || `/${slug}`,
    title,
    description,
    image,
    imageAlt,
    foodType: foodType as 'veg' | 'non-veg' | 'both',
    sortOrder: asNumberOrNull(b.sortOrder) ?? 0,
    isPublished: asBoolean(b.isPublished, true),
  };
}

export function validateGalleryPayload(body: unknown) {
  if (!body || typeof body !== 'object') {
    throw new Error('Invalid gallery item payload.');
  }
  const b = body as Record<string, unknown>;
  const category = asTrimmedString(b.category, 30) as Exclude<
    GalleryCategory,
    'all'
  >;
  if (!VALID_GALLERY_CATEGORIES.includes(category)) {
    throw new Error('Invalid gallery category.');
  }

  const image = asTrimmedString(b.image, 500);
  if (!image) {
    throw new Error('Image URL is required.');
  }

  const alt = validateLocalizedRequired(b.alt, 'Alt text');
  const caption = validateLocalizedRequired(b.caption, 'Caption');

  const id =
    asTrimmedString(b.id, 80) || `gal-${slugify(caption.en)}-${Date.now()}`;

  return {
    id,
    category,
    image,
    alt,
    caption,
    width: asNumberOrNull(b.width) ?? 1200,
    height: asNumberOrNull(b.height) ?? 900,
    sortOrder: asNumberOrNull(b.sortOrder) ?? 0,
    isPublished: asBoolean(b.isPublished, true),
  };
}

export function validateBusinessSettingsPayload(body: unknown) {
  if (!body || typeof body !== 'object') {
    throw new Error('Invalid business settings payload.');
  }
  const b = body as Record<string, unknown>;

  const name = validateLocalizedRequired(b.name, 'Business Name');
  const tagline = validateLocalizedRequired(b.tagline, 'Tagline');
  const description = validateLocalizedRequired(b.description, 'Description');

  const contactObj = (b.contact as Record<string, unknown>) || {};
  const addressObj = (b.address as Record<string, unknown>) || {};
  const fullAddressObj =
    (addressObj.fullAddress as Record<string, unknown>) || {};
  const geoObj = (b.geo as Record<string, unknown>) || {};
  const mapsObj = (b.maps as Record<string, unknown>) || {};
  const hoursObj = (b.hours as Record<string, unknown>) || {};
  const socialObj = (b.social as Record<string, unknown>) || {};
  const facilitiesObj =
    (b.confirmedFacilities as Record<string, unknown>) || {};

  const rawSchedule = Array.isArray(hoursObj.schedule) ? hoursObj.schedule : [];
  const schedule = rawSchedule
    .filter((entry): entry is Record<string, unknown> => Boolean(entry && typeof entry === 'object'))
    .map((entry) => {
      const day = asTrimmedString(entry.day, 20) as DayOfWeek;
      if (!VALID_DAYS.includes(day)) {
        throw new Error(`Invalid day of week: ${day}`);
      }
      const isClosed = asBoolean(entry.isClosed, false);
      const open = asTrimmedString(entry.open, 10) || null;
      const close = asTrimmedString(entry.close, 10) || null;
      return { day, open, close, isClosed };
    });

  const paymentMethodsRaw = facilitiesObj.paymentMethods as
    | Record<string, unknown>
    | null
    | undefined;
  const paymentMethods =
    paymentMethodsRaw &&
    (asTrimmedString(paymentMethodsRaw.en, 300) ||
      asTrimmedString(paymentMethodsRaw.ta, 300))
      ? {
          en: asTrimmedString(paymentMethodsRaw.en, 300),
          ta: asTrimmedString(paymentMethodsRaw.ta, 300),
        }
      : null;

  return {
    key: 'primary',
    name,
    tagline,
    description,
    priceRange: asTrimmedString(b.priceRange, 20) || null,
    menuPdfUrl: asTrimmedString(b.menuPdfUrl, 500) || null,
    contact: {
      phone: asTrimmedString(contactObj.phone, 40),
      whatsapp: asTrimmedString(contactObj.whatsapp, 40),
      email: asTrimmedString(contactObj.email, 120),
    },
    address: {
      street: asTrimmedString(addressObj.street, 200),
      locality: asTrimmedString(addressObj.locality, 120),
      city: asTrimmedString(addressObj.city, 120),
      district: asTrimmedString(addressObj.district, 120),
      state: asTrimmedString(addressObj.state, 120) || 'Tamil Nadu',
      postalCode: asTrimmedString(addressObj.postalCode, 20),
      country: asTrimmedString(addressObj.country, 10) || 'IN',
      fullAddress: {
        en: asTrimmedString(fullAddressObj.en, 300),
        ta: asTrimmedString(fullAddressObj.ta, 300),
      },
    },
    geo: {
      latitude: asNumberOrNull(geoObj.latitude),
      longitude: asNumberOrNull(geoObj.longitude),
    },
    maps: {
      googleMapsUrl: asTrimmedString(mapsObj.googleMapsUrl, 600),
      googleMapsEmbedUrl: asTrimmedString(mapsObj.googleMapsEmbedUrl, 800),
      googleBusinessProfileUrl: asTrimmedString(
        mapsObj.googleBusinessProfileUrl,
        600
      ),
      googleReviewUrl: asTrimmedString(mapsObj.googleReviewUrl, 600),
    },
    hours: {
      displayWorkingHours: {
        en: asTrimmedString(
          (hoursObj.displayWorkingHours as Record<string, unknown>)?.en,
          200
        ),
        ta: asTrimmedString(
          (hoursObj.displayWorkingHours as Record<string, unknown>)?.ta,
          200
        ),
      },
      breakfastTimings: {
        en: asTrimmedString(
          (hoursObj.breakfastTimings as Record<string, unknown>)?.en,
          200
        ),
        ta: asTrimmedString(
          (hoursObj.breakfastTimings as Record<string, unknown>)?.ta,
          200
        ),
      },
      lunchTimings: {
        en: asTrimmedString(
          (hoursObj.lunchTimings as Record<string, unknown>)?.en,
          200
        ),
        ta: asTrimmedString(
          (hoursObj.lunchTimings as Record<string, unknown>)?.ta,
          200
        ),
      },
      schedule,
    },
    social: {
      instagram: asTrimmedString(socialObj.instagram, 400),
      facebook: asTrimmedString(socialObj.facebook, 400),
      youtube: asTrimmedString(socialObj.youtube, 400),
    },
    confirmedFacilities: {
      takeaway: asBoolean(facilitiesObj.takeaway, false),
      parking: asBoolean(facilitiesObj.parking, false),
      delivery: asBoolean(facilitiesObj.delivery, false),
      paymentMethods,
    },
    isPublished: asBoolean(b.isPublished, true),
  };
}

export function validateSeoPayload(body: unknown) {
  if (!body || typeof body !== 'object') {
    throw new Error('Invalid SEO settings payload.');
  }
  const b = body as Record<string, unknown>;
  const route = asTrimmedString(b.route, 40) as SeoRouteKey;
  if (!VALID_SEO_ROUTES.includes(route)) {
    throw new Error('Invalid SEO route identifier.');
  }

  const title = validateLocalizedRequired(b.title, 'SEO Title');
  const description = validateLocalizedRequired(b.description, 'Meta Description');

  const keywordsObj = (b.keywords as Record<string, unknown>) || {};

  return {
    route,
    title,
    description,
    keywords: {
      en: asTrimmedString(keywordsObj.en, 500),
      ta: asTrimmedString(keywordsObj.ta, 500),
    },
    ogImage: asTrimmedString(b.ogImage, 500),
    isPublished: asBoolean(b.isPublished, true),
  };
}
