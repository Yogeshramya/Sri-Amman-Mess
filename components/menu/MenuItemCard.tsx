import Image from 'next/image';
import { Award } from 'lucide-react';
import { FoodTypeBadge } from '@/components/common/FoodBadge';
import type { Dictionary } from '@/lib/dictionary';
import { resolveMediaUrl } from '@/lib/media';
import { cn, formatInrPrice, pickLocale } from '@/lib/utils';
import type { Locale, MenuItem } from '@/types';

interface MenuItemCardProps {
  item: MenuItem;
  locale: Locale;
  dict: Dictionary;
  priority?: boolean;
}

export function MenuItemCard({
  item,
  locale,
  dict,
  priority = false,
}: MenuItemCardProps) {
  const formattedPrice = formatInrPrice(item.price);
  const primaryName = pickLocale(item.name, locale);
  const secondaryName = locale === 'en' ? item.name.ta : item.name.en;

  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-2xl border border-maroon/12 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover',
        !item.isAvailable && 'opacity-85'
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-dark">
        <Image
          src={resolveMediaUrl(item.image)}
          alt={pickLocale(item.imageAlt, locale)}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.isSignature && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-maroon-dark/90 px-3 py-1 text-xs font-semibold text-gold-light shadow">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            {dict.common.signature}
          </span>
        )}
        <span
          className={cn(
            'absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm',
            item.isAvailable
              ? 'bg-leaf text-white'
              : 'bg-ink/80 text-white'
          )}
        >
          {item.isAvailable ? dict.common.available : dict.common.unavailable}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <FoodTypeBadge
            foodType={item.foodType}
            label={item.foodType === 'veg' ? dict.common.veg : dict.common.nonVeg}
          />
          {formattedPrice !== null && (
            <span className="font-heading text-lg font-bold text-maroon">
              {formattedPrice}
            </span>
          )}
        </div>

        <h3 className="font-heading text-xl font-bold text-ink">
          {primaryName}
        </h3>
        <p className="font-tamil text-sm font-medium text-maroon-dark/80">
          {secondaryName}
        </p>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
          {pickLocale(item.description, locale)}
        </p>
      </div>
    </article>
  );
}
