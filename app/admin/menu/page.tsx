import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import {
  MenuManagerClient,
  type AdminMenuItem,
} from '@/components/admin/MenuManagerClient';
import { getAdminSession } from '@/lib/auth';
import { seedDatabaseIfEmpty } from '@/lib/data-service';
import { connectToDatabase } from '@/lib/mongodb';
import { MenuItemModel } from '@/models/MenuItem';

export const dynamic = 'force-dynamic';

export default async function AdminMenuPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  await connectToDatabase();
  await seedDatabaseIfEmpty();

  const docs = await MenuItemModel.find()
    .sort({ sortOrder: 1, createdAt: 1 })
    .lean();

  const initialItems: AdminMenuItem[] = docs.map((d) => ({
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
    isPublished: d.isPublished !== false,
    sortOrder: d.sortOrder ?? 0,
  }));

  return (
    <AdminShell
      adminName={session.name}
      adminEmail={session.email}
      title="Menu Items Management"
      description="Add, update, or toggle availability and INR prices for Sri Amman Mess dishes."
    >
      <MenuManagerClient initialItems={initialItems} />
    </AdminShell>
  );
}
