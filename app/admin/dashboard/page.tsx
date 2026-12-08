import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  Building2,
  CheckCircle2,
  FolderKanban,
  Images,
  SearchCode,
  UtensilsCrossed,
  XCircle,
} from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { SeedButton } from '@/components/admin/SeedButton';
import { getAdminSession } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import { isR2StorageConfigured } from '@/lib/r2';
import { BusinessSettingsModel } from '@/models/BusinessSettings';
import { CategoryModel } from '@/models/Category';
import { GalleryItemModel } from '@/models/GalleryItem';
import { MenuItemModel } from '@/models/MenuItem';
import { SeoSettingsModel } from '@/models/SeoSettings';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  await connectToDatabase();
  const [
    menuCount,
    availableMenuCount,
    categoryCount,
    galleryCount,
    seoCount,
    businessDoc,
  ] = await Promise.all([
    MenuItemModel.countDocuments(),
    MenuItemModel.countDocuments({ isAvailable: true }),
    CategoryModel.countDocuments(),
    GalleryItemModel.countDocuments(),
    SeoSettingsModel.countDocuments(),
    BusinessSettingsModel.findOne({ key: 'primary' }).lean(),
  ]);

  const r2Configured = isR2StorageConfigured();
  const businessConfigured = Boolean(
    businessDoc?.contact?.phone ||
      businessDoc?.address?.fullAddress?.en ||
      businessDoc?.maps?.googleMapsUrl
  );

  const cards = [
    {
      label: 'Menu Items',
      value: `${menuCount}`,
      sub: `${availableMenuCount} marked available`,
      href: '/admin/menu',
      icon: UtensilsCrossed,
    },
    {
      label: 'Food Categories',
      value: `${categoryCount}`,
      sub: 'Homepage & dedicated pages',
      href: '/admin/categories',
      icon: FolderKanban,
    },
    {
      label: 'Gallery Photos',
      value: `${galleryCount}`,
      sub: r2Configured ? 'Cloudflare R2 upload ready' : 'Local / R2 fallback',
      href: '/admin/gallery',
      icon: Images,
    },
    {
      label: 'SEO Overrides',
      value: `${seoCount}`,
      sub: 'Localized title & meta tags',
      href: '/admin/seo-settings',
      icon: SearchCode,
    },
  ];

  return (
    <AdminShell
      adminName={session.name}
      adminEmail={session.email}
      title="Dashboard"
      description="Manage Sri Amman Mess menu items, pricing, gallery images, business hours, and SEO metadata."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-2xl border border-maroon/12 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-ink-muted">{card.label}</p>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-maroon/10 text-maroon">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-3 font-heading text-3xl font-bold text-ink">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-ink-muted">{card.sub}</p>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-maroon/12 bg-white p-6 shadow-card">
          <h2 className="font-heading text-xl font-bold text-ink">
            System Connections
          </h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-xl bg-cream/60 px-4 py-3">
              <span className="font-medium text-ink">MongoDB Database</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-leaf-dark">
                <CheckCircle2 className="h-4 w-4" />
                Connected
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-cream/60 px-4 py-3">
              <span className="font-medium text-ink">
                Cloudflare R2 Upload Keys
              </span>
              {r2Configured ? (
                <span className="inline-flex items-center gap-1.5 font-semibold text-leaf-dark">
                  <CheckCircle2 className="h-4 w-4" />
                  Configured
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-semibold text-maroon">
                  <XCircle className="h-4 w-4" />
                  Add R2 API keys in .env.local
                </span>
              )}
            </div>
            <div className="flex items-center justify-between rounded-xl bg-cream/60 px-4 py-3">
              <span className="font-medium text-ink">
                Restaurant Contact & Address
              </span>
              {businessConfigured ? (
                <span className="inline-flex items-center gap-1.5 font-semibold text-leaf-dark">
                  <CheckCircle2 className="h-4 w-4" />
                  Configured
                </span>
              ) : (
                <Link
                  href="/admin/business-settings"
                  className="text-xs font-semibold text-maroon hover:underline"
                >
                  Configure now →
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-maroon/12 bg-white p-6 shadow-card">
          <div>
            <h2 className="font-heading text-xl font-bold text-ink">
              Quick Actions
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Any edits published here automatically revalidate the public
              English (`/en`) and Tamil (`/ta`) pages.
            </p>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap gap-3">
              <Link
                href="/admin/menu"
                className="inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white hover:bg-maroon-dark"
              >
                <UtensilsCrossed className="h-4 w-4" />
                <span>Manage Menu</span>
              </Link>
              <Link
                href="/admin/business-settings"
                className="inline-flex items-center gap-2 rounded-full border border-maroon/25 bg-cream px-5 py-2.5 text-sm font-semibold text-maroon hover:bg-cream-dark"
              >
                <Building2 className="h-4 w-4" />
                <span>Edit Business Details</span>
              </Link>
            </div>

            <div className="border-t border-maroon/10 pt-4">
              <SeedButton />
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
