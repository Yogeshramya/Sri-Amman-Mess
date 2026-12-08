'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn, pickLocale } from '@/lib/utils';
import type { FAQItem, Locale } from '@/types';

interface FaqAccordionProps {
  items: FAQItem[];
  locale: Locale;
}

export function FaqAccordion({ items, locale }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl border border-maroon/15 bg-white shadow-sm transition-shadow hover:shadow-card"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold text-ink transition-colors hover:bg-cream/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-maroon sm:px-6 sm:text-lg"
              >
                <span>{pickLocale(item.question, locale)}</span>
                <ChevronDown
                  className={cn(
                    'h-5 w-5 shrink-0 text-maroon transition-transform duration-200',
                    isOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="border-t border-maroon/10 bg-cream/35 px-5 py-4 text-sm leading-relaxed text-ink-muted sm:px-6 sm:text-base"
            >
              {pickLocale(item.answer, locale)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
