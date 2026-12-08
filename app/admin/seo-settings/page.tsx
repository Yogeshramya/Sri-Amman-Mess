import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import {
  SeoSettingsClient,
  type AdminSeoSetting,
} from '@/components/admin/SeoSettingsClient';
import { businessConfig } from '@/config/business';
import { getAdminSession } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import { SeoSettingsModel } from '@/models/SeoSettings';

export const dynamic = 'force-dynamic';

export default async function AdminSeoSettingsPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  await connectToDatabase();
  const docs = await SeoSettingsModel.find().sort({ route: 1 }).lean();

  const initialSettings: AdminSeoSetting[] = docs.map((d) => ({
    route: d.route,
    title: { en: d.title?.en ?? '', ta: d.title?.ta ?? '' },
    description: {
      en: d.description?.en ?? '',
      ta: d.description?.ta ?? '',
    },
    keywords: { en: d.keywords?.en ?? '', ta: d.keywords?.ta ?? '' },
    ogImage: d.ogImage ?? '',
    isPublished: d.isPublished !== false,
  }));

  return (
    <AdminShell
      adminName={session.name}
      adminEmail={session.email}
      title="SEO Settings"
      description="Customize localized titles, meta descriptions, keywords, and Open Graph images per route."
    >
      <SeoSettingsClient
        initialSettings={initialSettings}
        siteUrl={businessConfig.websiteDomain}
      />
    </AdminShell>
  );
}
