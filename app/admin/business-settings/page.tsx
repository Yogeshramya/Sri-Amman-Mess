import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import {
  BusinessSettingsClient,
  type AdminBusinessSettings,
} from '@/components/admin/BusinessSettingsClient';
import { businessConfig } from '@/config/business';
import { getAdminSession } from '@/lib/auth';
import { seedDatabaseIfEmpty } from '@/lib/data-service';
import { connectToDatabase } from '@/lib/mongodb';
import { BusinessSettingsModel } from '@/models/BusinessSettings';

export const dynamic = 'force-dynamic';

export default async function AdminBusinessSettingsPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  await connectToDatabase();
  await seedDatabaseIfEmpty();

  const doc = await BusinessSettingsModel.findOne({ key: 'primary' }).lean();

  const initialSettings: AdminBusinessSettings = {
    name: {
      en: doc?.name?.en || businessConfig.name.en,
      ta: doc?.name?.ta || businessConfig.name.ta,
    },
    tagline: {
      en: doc?.tagline?.en || businessConfig.tagline.en,
      ta: doc?.tagline?.ta || businessConfig.tagline.ta,
    },
    description: {
      en: doc?.description?.en || businessConfig.description.en,
      ta: doc?.description?.ta || businessConfig.description.ta,
    },
    priceRange: doc?.priceRange ?? businessConfig.priceRange,
    menuPdfUrl: doc?.menuPdfUrl ?? businessConfig.menuPdfUrl,
    contact: {
      phone: doc?.contact?.phone ?? '',
      whatsapp: doc?.contact?.whatsapp ?? '',
      email: doc?.contact?.email ?? '',
    },
    address: {
      street: doc?.address?.street ?? '',
      locality: doc?.address?.locality ?? '',
      city: doc?.address?.city ?? '',
      district: doc?.address?.district ?? '',
      state: doc?.address?.state ?? 'Tamil Nadu',
      postalCode: doc?.address?.postalCode ?? '',
      country: doc?.address?.country ?? 'IN',
      fullAddress: {
        en: doc?.address?.fullAddress?.en ?? '',
        ta: doc?.address?.fullAddress?.ta ?? '',
      },
    },
    geo: {
      latitude: doc?.geo?.latitude ?? null,
      longitude: doc?.geo?.longitude ?? null,
    },
    maps: {
      googleMapsUrl: doc?.maps?.googleMapsUrl ?? '',
      googleMapsEmbedUrl: doc?.maps?.googleMapsEmbedUrl ?? '',
      googleBusinessProfileUrl: doc?.maps?.googleBusinessProfileUrl ?? '',
      googleReviewUrl: doc?.maps?.googleReviewUrl ?? '',
    },
    hours: {
      displayWorkingHours: {
        en: doc?.hours?.displayWorkingHours?.en ?? '',
        ta: doc?.hours?.displayWorkingHours?.ta ?? '',
      },
      breakfastTimings: {
        en: doc?.hours?.breakfastTimings?.en ?? '',
        ta: doc?.hours?.breakfastTimings?.ta ?? '',
      },
      lunchTimings: {
        en: doc?.hours?.lunchTimings?.en ?? '',
        ta: doc?.hours?.lunchTimings?.ta ?? '',
      },
      schedule: (doc?.hours?.schedule ?? []).map((s) => ({
        day: s.day,
        open: s.open ?? null,
        close: s.close ?? null,
        isClosed: Boolean(s.isClosed),
      })),
    },
    social: {
      instagram: doc?.social?.instagram ?? '',
      facebook: doc?.social?.facebook ?? '',
      youtube: doc?.social?.youtube ?? '',
    },
    confirmedFacilities: {
      takeaway: Boolean(doc?.confirmedFacilities?.takeaway),
      parking: Boolean(doc?.confirmedFacilities?.parking),
      delivery: Boolean(doc?.confirmedFacilities?.delivery),
      paymentMethods: doc?.confirmedFacilities?.paymentMethods
        ? {
            en: doc.confirmedFacilities.paymentMethods.en ?? '',
            ta: doc.confirmedFacilities.paymentMethods.ta ?? '',
          }
        : null,
    },
    isPublished: doc?.isPublished !== false,
  };

  return (
    <AdminShell
      adminName={session.name}
      adminEmail={session.email}
      title="Business Settings"
      description="Manage verified contact numbers, Google Maps links, opening hours, and bilingual descriptions."
    >
      <BusinessSettingsClient initialSettings={initialSettings} />
    </AdminShell>
  );
}
