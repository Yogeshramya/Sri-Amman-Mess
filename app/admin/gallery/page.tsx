import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import {
  GalleryManagerClient,
  type AdminGalleryItem,
} from '@/components/admin/GalleryManagerClient';
import { getAdminSession } from '@/lib/auth';
import { seedDatabaseIfEmpty } from '@/lib/data-service';
import { connectToDatabase } from '@/lib/mongodb';
import { GalleryItemModel } from '@/models/GalleryItem';

export const dynamic = 'force-dynamic';

export default async function AdminGalleryPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  await connectToDatabase();
  await seedDatabaseIfEmpty();

  const docs = await GalleryItemModel.find()
    .sort({ sortOrder: 1, createdAt: -1 })
    .lean();

  const initialItems: AdminGalleryItem[] = docs.map((d) => ({
    id: d.id,
    category: d.category,
    image: d.image,
    alt: { en: d.alt.en, ta: d.alt.ta },
    caption: { en: d.caption.en, ta: d.caption.ta },
    width: d.width ?? 1200,
    height: d.height ?? 900,
    sortOrder: d.sortOrder ?? 0,
    isPublished: d.isPublished !== false,
  }));

  return (
    <AdminShell
      adminName={session.name}
      adminEmail={session.email}
      title="Gallery Management"
      description="Upload restaurant and food photos to Cloudflare R2 and manage bilingual captions."
    >
      <GalleryManagerClient initialItems={initialItems} />
    </AdminShell>
  );
}
