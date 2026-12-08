import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { Locale } from '@/types';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  locale: Locale;
  homeLabel: string;
  items: BreadcrumbItem[];
  dark?: boolean;
}

export function Breadcrumbs({
  locale,
  homeLabel,
  items,
  dark = false,
}: BreadcrumbsProps) {
  const textColor = dark ? 'text-cream/80' : 'text-ink-muted';
  const activeColor = dark ? 'text-gold-light' : 'text-maroon';

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${textColor}`}>
        <li>
          <Link
            href={`/${locale}`}
            className="transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
          >
            {homeLabel}
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link
                  href={`/${locale}${item.href}`}
                  className="transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                >
                  {item.label}
                </Link>
              ) : (
                <span className={`font-medium ${activeColor}`} aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
