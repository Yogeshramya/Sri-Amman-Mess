'use client';

import { useMemo, useState } from 'react';
import { Download, Printer, Search } from 'lucide-react';
import { MenuItemCard } from '@/components/menu/MenuItemCard';
import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
} from '@/config/business';
import type { Dictionary } from '@/lib/dictionary';
import { resolveMediaUrl } from '@/lib/media';
import { cn } from '@/lib/utils';
import type { Locale, MenuCategorySlug, MenuItem } from '@/types';

interface MenuExplorerProps {
  items: MenuItem[];
  locale: Locale;
  dict: Dictionary;
  config?: BusinessConfig;
}

type FilterTab = 'all' | MenuCategorySlug;

export function MenuExplorer({
  items,
  locale,
  dict,
  config = defaultBusinessConfig,
}: MenuExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FilterTab>('all');

  const tabs: Array<{ key: FilterTab; label: string }> = [
    { key: 'all', label: dict.menuPage.allCategories },
    { key: 'breakfast', label: dict.nav.breakfast },
    { key: 'veg-meals', label: dict.nav.vegMeals },
    { key: 'non-veg-meals', label: dict.nav.nonVegMeals },
    { key: 'side-dishes', label: dict.menuPage.sideDishes },
    { key: 'signature-specials', label: dict.menuPage.signatureSpecials },
  ];

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return [...items]
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .filter((item) => {
        if (selectedCategory !== 'all' && item.category !== selectedCategory) {
          return false;
        }
        if (!query) return true;
        return (
          item.name.en.toLowerCase().includes(query) ||
          item.name.ta.toLowerCase().includes(query) ||
          item.description.en.toLowerCase().includes(query) ||
          item.description.ta.toLowerCase().includes(query)
        );
      });
  }, [items, searchQuery, selectedCategory]);

  return (
    <div>
      <div className="no-print mb-6 flex flex-col gap-4 rounded-2xl border border-maroon/12 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={dict.menuPage.searchPlaceholder}
            aria-label={dict.menuPage.searchPlaceholder}
            className="w-full rounded-full border border-maroon/20 bg-cream/40 py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-maroon focus:bg-white focus:outline-none focus:ring-2 focus:ring-maroon/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full border border-maroon/25 bg-white px-4 py-2.5 text-sm font-semibold text-maroon transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{dict.menuPage.printMenu}</span>
          </button>

          {config.menuPdfUrl && (
            <a
              href={resolveMediaUrl(config.menuPdfUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{dict.menuPage.downloadPdf}</span>
            </a>
          )}
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Menu categories"
        className="no-print mb-8 flex flex-wrap gap-2"
      >
        {tabs.map((tab) => {
          const isActive = selectedCategory === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(tab.key)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon',
                isActive
                  ? 'bg-maroon text-white shadow-sm'
                  : 'border border-maroon/20 bg-white text-ink hover:bg-maroon/5'
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-maroon/15 bg-white p-10 text-center text-ink-muted">
          {dict.menuPage.noResults}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} locale={locale} dict={dict} />
          ))}
        </div>
      )}

      <p className="mt-8 text-center text-sm text-ink-muted">
        {dict.menuPage.dineInNote}
      </p>
    </div>
  );
}
