import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import {
  CategoriesManagerClient,
  type AdminCategoryItem,
} from '@/components/admin/CategoriesManagerClient';
import { getAdminSession } from '@/lib/auth';
import { seedDatabaseIfEmpty } from '@/lib/data-service';
import { connectToDatabase } from '@/lib/mongodb';
import { CategoryModel } from '@/models/Category';

export const dynamic = 'force-dynamic';

export default async function AdminCategoriesPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  await connectToDatabase();
  await seedDatabaseIfEmpty();

  const docs = await CategoryModel.find()
    .sort({ sortOrder: 1, createdAt: 1 })
    .lean();

  const initialCategories: AdminCategoryItem[] = docs.map((d) => ({
    id: d.id,
    slug: d.slug,
    menuFilter: d.menuFilter,
    href: d.href,
    title: { en: d.title.en, ta: d.title.ta },
    description: { en: d.description.en, ta: d.description.ta },
    image: d.image,
    imageAlt: { en: d.imageAlt.en, ta: d.imageAlt.ta },
    foodType: d.foodType,
    sortOrder: d.sortOrder ?? 0,
    isPublished: d.isPublished !== false,
  }));

  return (
    <AdminShell
      adminName={session.name}
      adminEmail={session.email}
      title="Food Categories"
      description="Update the four signature category cards shown across the homepage."
    >
      <CategoriesManagerClient initialCategories={initialCategories} />
    </AdminShell>
  );
}
