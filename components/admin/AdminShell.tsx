'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import {
  Building2,
  ExternalLink,
  FolderKanban,
  Images,
  LayoutDashboard,
  LogOut,
  Menu,
  SearchCode,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AdminShellProps {
  adminName: string;
  adminEmail: string;
  title: string;
  description?: string;
  children: ReactNode;
}

const NAV_ITEMS = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/menu', label: 'Menu Items', icon: UtensilsCrossed },
  { href: '/admin/categories', label: 'Categories', icon: FolderKanban },
  { href: '/admin/gallery', label: 'Gallery (R2)', icon: Images },
  { href: '/admin/business-settings', label: 'Business Settings', icon: Building2 },
  { href: '/admin/seo-settings', label: 'SEO Settings', icon: SearchCode },
];

export function AdminShell({
  adminName,
  adminEmail,
  title,
  description,
  children,
}: AdminShellProps) {
  const pathname = usePathname() || '/admin/dashboard';
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } finally {
      router.push('/admin/login');
      router.refresh();
    }
  }

  return (
    <div className="min-h-screen bg-cream lg:flex">
      {/* Sidebar Desktop */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-gold/25 bg-maroon-dark text-cream lg:flex">
        <div className="flex items-center gap-3 border-b border-gold/20 px-5 py-5">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-gold/60 bg-cream">
            <Image
              src="/logo.png"
              alt="Sri Amman Mess logo"
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate font-heading text-base font-bold text-white">
              Sri Amman Mess
            </p>
            <p className="text-[11px] font-medium text-gold-light">
              Admin Console
            </p>
          </div>
        </div>

        <nav aria-label="Admin navigation" className="flex-1 space-y-1 p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-gold text-ink shadow-sm'
                    : 'text-cream/85 hover:bg-white/10 hover:text-white'
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-gold/20 p-4">
          <div className="rounded-xl bg-black/20 p-3">
            <p className="truncate text-xs font-semibold text-white">
              {adminName}
            </p>
            <p className="truncate text-[11px] text-cream/70">{adminEmail}</p>
          </div>

          <Link
            href="/en"
            target="_blank"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gold/35 px-3 py-2 text-xs font-semibold text-gold-light transition-colors hover:bg-white/10"
          >
            <span>View Live Site</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-maroon px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-maroon-light disabled:opacity-60"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{loggingOut ? 'Signing out...' : 'Sign Out'}</span>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Header */}
        <header className="flex items-center justify-between border-b border-maroon/15 bg-maroon-dark px-4 py-3 text-cream lg:hidden">
          <Link href="/admin/dashboard" className="flex items-center gap-2.5">
            <div className="relative h-9 w-9 overflow-hidden rounded-full border border-gold/60 bg-cream">
              <Image
                src="/logo.png"
                alt="Sri Amman Mess logo"
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-heading text-sm font-bold text-white">
                Sri Amman Mess
              </p>
              <p className="text-[11px] text-gold-light">Admin Console</p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle admin menu"
            className="rounded-lg border border-gold/30 p-2 text-cream"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {mobileOpen && (
          <div className="border-b border-gold/25 bg-maroon-dark px-4 py-3 text-cream lg:hidden">
            <nav className="grid gap-1 sm:grid-cols-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium',
                      active
                        ? 'bg-gold text-ink'
                        : 'text-cream/85 hover:bg-white/10'
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="mt-3 flex gap-2 border-t border-gold/20 pt-3">
              <Link
                href="/en"
                target="_blank"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-gold/35 px-3 py-2 text-xs font-semibold text-gold-light"
              >
                <span>Live Site</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-maroon px-3 py-2 text-xs font-semibold text-white"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 border-b border-maroon/12 pb-4">
              <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                {title}
              </h1>
              {description && (
                <p className="mt-1 text-sm text-ink-muted">{description}</p>
              )}
            </div>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
