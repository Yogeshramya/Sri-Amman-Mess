import { businessConfig, type BusinessConfig } from '@/config/business';
import { foodCategories } from '@/data/categories';
import { galleryItems } from '@/data/gallery';
import { menuItems } from '@/data/menu';
import { connectToDatabase, isMongoConfigured } from '@/lib/mongodb';
import { BusinessSettingsModel } from '@/models/BusinessSettings';
import { CategoryModel } from '@/models/Category';
import { GalleryItemModel } from '@/models/GalleryItem';
import { MenuItemModel } from '@/models/MenuItem';
import { SeoSettingsModel } from '@/models/SeoSettings';
import type { CategoryInfo, GalleryItem, MenuItem } from '@/types';
import type { SeoRouteKey } from '@/lib/validation';

export function isDynamicAdminMode(): boolean {
  return isMongoConfigured();
}

export interface SeoOverride {
  route: SeoRouteKey;
  title: { en: string; ta: string };
  description: { en: string; ta: string };
  keywords: { en: string; ta: string };
  ogImage: string;
}

/**
 * Loads live BusinessConfig from MongoDB when dynamic mode is active and published,
 * otherwise falls back cleanly to static businessConfig.
 */
export async function getPublicBusinessConfig(): Promise<BusinessConfig> {
  if (!isDynamicAdminMode()) {
    return businessConfig;
  }

  try {
    await connectToDatabase();
    const doc = await BusinessSettingsModel.findOne({
      key: 'primary',
      isPublished: true,
    }).lean();

    if (!doc) return businessConfig;

    return {
      ...businessConfig,
      name: {
        en: doc.name?.en || businessConfig.name.en,
        ta: doc.name?.ta || businessConfig.name.ta,
      },
      tagline: {
        en: doc.tagline?.en || businessConfig.tagline.en,
        ta: doc.tagline?.ta || businessConfig.tagline.ta,
      },
      description: {
        en: doc.description?.en || businessConfig.description.en,
        ta: doc.description?.ta || businessConfig.description.ta,
      },
      priceRange: doc.priceRange ?? businessConfig.priceRange,
      menuPdfUrl: doc.menuPdfUrl ?? businessConfig.menuPdfUrl,
      contact: {
        phone: doc.contact?.phone ?? businessConfig.contact.phone,
        whatsapp: doc.contact?.whatsapp ?? businessConfig.contact.whatsapp,
        email: doc.contact?.email ?? businessConfig.contact.email,
      },
      address: {
        street: doc.address?.street ?? businessConfig.address.street,
        locality: doc.address?.locality ?? businessConfig.address.locality,
        city: doc.address?.city ?? businessConfig.address.city,
        district: doc.address?.district ?? businessConfig.address.district,
        state: doc.address?.state ?? businessConfig.address.state,
        postalCode: doc.address?.postalCode ?? businessConfig.address.postalCode,
        country: doc.address?.country ?? businessConfig.address.country,
        fullAddress: {
          en:
            doc.address?.fullAddress?.en ??
            businessConfig.address.fullAddress.en,
          ta:
            doc.address?.fullAddress?.ta ??
            businessConfig.address.fullAddress.ta,
        },
      },
      geo: {
        latitude: doc.geo?.latitude ?? businessConfig.geo.latitude,
        longitude: doc.geo?.longitude ?? businessConfig.geo.longitude,
      },
      maps: {
        googleMapsUrl:
          doc.maps?.googleMapsUrl ?? businessConfig.maps.googleMapsUrl,
        googleMapsEmbedUrl:
          doc.maps?.googleMapsEmbedUrl ?? businessConfig.maps.googleMapsEmbedUrl,
        googleBusinessProfileUrl:
          doc.maps?.googleBusinessProfileUrl ??
          businessConfig.maps.googleBusinessProfileUrl,
        googleReviewUrl:
          doc.maps?.googleReviewUrl ?? businessConfig.maps.googleReviewUrl,
      },
      hours: {
        timezone: 'Asia/Kolkata',
        displayWorkingHours: {
          en:
            doc.hours?.displayWorkingHours?.en ??
            businessConfig.hours.displayWorkingHours.en,
          ta:
            doc.hours?.displayWorkingHours?.ta ??
            businessConfig.hours.displayWorkingHours.ta,
        },
        breakfastTimings: {
          en:
            doc.hours?.breakfastTimings?.en ??
            businessConfig.hours.breakfastTimings.en,
          ta:
            doc.hours?.breakfastTimings?.ta ??
            businessConfig.hours.breakfastTimings.ta,
        },
        lunchTimings: {
          en:
            doc.hours?.lunchTimings?.en ??
            businessConfig.hours.lunchTimings.en,
          ta:
            doc.hours?.lunchTimings?.ta ??
            businessConfig.hours.lunchTimings.ta,
        },
        schedule:
          doc.hours?.schedule && doc.hours.schedule.length > 0
            ? doc.hours.schedule.map((s) => ({
                day: s.day,
                open: s.open ?? null,
                close: s.close ?? null,
                isClosed: Boolean(s.isClosed),
              }))
            : businessConfig.hours.schedule,
      },
      social: {
        instagram: doc.social?.instagram ?? businessConfig.social.instagram,
        facebook: doc.social?.facebook ?? businessConfig.social.facebook,
        youtube: doc.social?.youtube ?? businessConfig.social.youtube,
      },
      confirmedFacilities: {
        takeaway: Boolean(doc.confirmedFacilities?.takeaway),
        parking: Boolean(doc.confirmedFacilities?.parking),
        delivery: Boolean(doc.confirmedFacilities?.delivery),
        paymentMethods: doc.confirmedFacilities?.paymentMethods
          ? {
              en: doc.confirmedFacilities.paymentMethods.en ?? '',
              ta: doc.confirmedFacilities.paymentMethods.ta ?? '',
            }
          : null,
      },
    };
  } catch {
    return businessConfig;
  }
}

export async function getPublicMenuItems(): Promise<MenuItem[]> {
  if (!isDynamicAdminMode()) {
    return menuItems;
  }

  try {
    await connectToDatabase();
    const docs = await MenuItemModel.find({ isPublished: true })
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();

    if (!docs || docs.length === 0) {
      return menuItems;
    }

    return docs.map((d) => ({
      id: d.id,
      slug: d.slug,
      name: { en: d.name.en, ta: d.name.ta },
      description: { en: d.description.en, ta: d.description.ta },
      category: d.category,
      foodType: d.foodType,
      price: d.price ?? null,
      image: d.image,
      imageAlt: { en: d.imageAlt.en, ta: d.imageAlt.ta },
      isAvailable: Boolean(d.isAvailable),
      isFeatured: Boolean(d.isFeatured),
      isSignature: Boolean(d.isSignature),
      sortOrder: d.sortOrder ?? 0,
    }));
  } catch {
    return menuItems;
  }
}

export async function getPublicCategories(): Promise<CategoryInfo[]> {
  if (!isDynamicAdminMode()) {
    return foodCategories;
  }

  try {
    await connectToDatabase();
    const docs = await CategoryModel.find({ isPublished: true })
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();

    if (!docs || docs.length === 0) {
      return foodCategories;
    }

    return docs.map((d) => ({
      id: d.id,
      slug: d.slug,
      menuFilter: d.menuFilter,
      href: d.href,
      title: { en: d.title.en, ta: d.title.ta },
      description: { en: d.description.en, ta: d.description.ta },
      image: d.image,
      imageAlt: { en: d.imageAlt.en, ta: d.imageAlt.ta },
      foodType: d.foodType,
    }));
  } catch {
    return foodCategories;
  }
}

export async function getPublicGalleryItems(): Promise<GalleryItem[]> {
  if (!isDynamicAdminMode()) {
    return galleryItems;
  }

  try {
    await connectToDatabase();
    const docs = await GalleryItemModel.find({ isPublished: true })
      .sort({ sortOrder: 1, createdAt: -1 })
      .lean();

    if (!docs || docs.length === 0) {
      return galleryItems;
    }

    return docs.map((d) => ({
      id: d.id,
      category: d.category,
      image: d.image,
      alt: { en: d.alt.en, ta: d.alt.ta },
      caption: { en: d.caption.en, ta: d.caption.ta },
      width: d.width ?? 1200,
      height: d.height ?? 900,
    }));
  } catch {
    return galleryItems;
  }
}

export async function getPublicSeoOverride(
  route: SeoRouteKey
): Promise<SeoOverride | null> {
  if (!isDynamicAdminMode()) {
    return null;
  }

  try {
    await connectToDatabase();
    const doc = await SeoSettingsModel.findOne({
      route,
      isPublished: true,
    }).lean();

    if (!doc) return null;

    return {
      route: doc.route,
      title: { en: doc.title.en ?? '', ta: doc.title.ta ?? '' },
      description: {
        en: doc.description.en ?? '',
        ta: doc.description.ta ?? '',
      },
      keywords: {
        en: doc.keywords?.en ?? '',
        ta: doc.keywords?.ta ?? '',
      },
      ogImage: doc.ogImage ?? '',
    };
  } catch {
    return null;
  }
}

/**
 * Seeds empty MongoDB collections from verified local static data.
 * Does not overwrite any existing records in MongoDB.
 */
export async function seedDatabaseIfEmpty(): Promise<{
  menuSeeded: number;
  categoriesSeeded: number;
  gallerySeeded: number;
  businessSeeded: boolean;
}> {
  await connectToDatabase();

  let menuSeeded = 0;
  let categoriesSeeded = 0;
  let gallerySeeded = 0;
  let businessSeeded = false;

  if ((await MenuItemModel.countDocuments()) === 0) {
    await MenuItemModel.insertMany(
      menuItems.map((item) => ({ ...item, isPublished: true }))
    );
    menuSeeded = menuItems.length;
  }

  if ((await CategoryModel.countDocuments()) === 0) {
    await CategoryModel.insertMany(
      foodCategories.map((cat, idx) => ({
        ...cat,
        sortOrder: idx + 1,
        isPublished: true,
      }))
    );
    categoriesSeeded = foodCategories.length;
  }

  if ((await GalleryItemModel.countDocuments()) === 0) {
    await GalleryItemModel.insertMany(
      galleryItems.map((gal, idx) => ({
        ...gal,
        sortOrder: idx + 1,
        isPublished: true,
      }))
    );
    gallerySeeded = galleryItems.length;
  }

  if ((await BusinessSettingsModel.countDocuments({ key: 'primary' })) === 0) {
    await BusinessSettingsModel.create({
      key: 'primary',
      name: businessConfig.name,
      tagline: businessConfig.tagline,
      description: businessConfig.description,
      priceRange: businessConfig.priceRange,
      menuPdfUrl: businessConfig.menuPdfUrl,
      contact: businessConfig.contact,
      address: businessConfig.address,
      geo: businessConfig.geo,
      maps: businessConfig.maps,
      hours: {
        displayWorkingHours: businessConfig.hours.displayWorkingHours,
        breakfastTimings: businessConfig.hours.breakfastTimings,
        lunchTimings: businessConfig.hours.lunchTimings,
        schedule: businessConfig.hours.schedule,
      },
      social: businessConfig.social,
      confirmedFacilities: businessConfig.confirmedFacilities,
      isPublished: true,
    });
    businessSeeded = true;
  }

  return { menuSeeded, categoriesSeeded, gallerySeeded, businessSeeded };
}
