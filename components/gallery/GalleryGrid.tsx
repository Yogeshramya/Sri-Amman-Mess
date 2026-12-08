'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Dictionary } from '@/lib/dictionary';
import { resolveMediaUrl } from '@/lib/media';
import { cn, pickLocale } from '@/lib/utils';
import type { GalleryCategory, GalleryItem, Locale } from '@/types';

interface GalleryGridProps {
  items: GalleryItem[];
  locale: Locale;
  dict: Dictionary;
  showFilters?: boolean;
  maxItems?: number;
}

const FILTER_KEYS: GalleryCategory[] = [
  'all',
  'breakfast',
  'meals',
  'fish-fry',
  'side-dishes',
  'restaurant',
];

export function GalleryGrid({
  items,
  locale,
  dict,
  showFilters = true,
  maxItems,
}: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const availableCategories = FILTER_KEYS.filter(
    (key) => key === 'all' || items.some((item) => item.category === key)
  );

  const filteredItems = (
    activeCategory === 'all'
      ? items
      : items.filter((item) => item.category === activeCategory)
  ).slice(0, maxItems ?? items.length);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  return (
    <div>
      {showFilters && (
        <div
          className="mb-8 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Gallery categories"
        >
          {availableCategories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedIndex(null);
                }}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon',
                  isSelected
                    ? 'bg-maroon text-white shadow-sm'
                    : 'border border-maroon/20 bg-white text-ink hover:bg-maroon/5'
                )}
              >
                {dict.gallerySection.filters[cat]}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-maroon/12 bg-white text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-dark">
              <Image
                src={resolveMediaUrl(item.image)}
                alt={pickLocale(item.alt, locale)}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 items-center bg-white px-5 py-3.5">
              <p className="font-heading text-base font-semibold text-ink">
                {pickLocale(item.caption, locale)}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Accessible Keyboard + Touch Lightbox */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={pickLocale(activeItem.caption, locale)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const startX = touchStartX.current;
            const endX = e.changedTouches[0]?.clientX ?? null;
            if (startX !== null && endX !== null) {
              const delta = endX - startX;
              if (delta > 50) showPrev();
              if (delta < -50) showNext();
            }
            touchStartX.current = null;
          }}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-maroon-dark shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 rounded-full bg-ink/70 p-2 text-white transition-colors hover:bg-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-ink">
              <Image
                src={resolveMediaUrl(activeItem.image)}
                alt={pickLocale(activeItem.alt, locale)}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 bg-maroon-dark px-5 py-4 text-cream">
              <p className="font-heading text-base font-semibold sm:text-lg">
                {pickLocale(activeItem.caption, locale)}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="rounded-full border border-gold/40 p-2 text-cream transition-colors hover:bg-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="rounded-full border border-gold/40 p-2 text-cream transition-colors hover:bg-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
