import { cn } from '@/lib/utils';
import type { FoodType } from '@/types';

interface FoodBadgeProps {
  foodType: FoodType;
  label: string;
  className?: string;
}

export function FoodTypeBadge({ foodType, label, className }: FoodBadgeProps) {
  const isVeg = foodType === 'veg';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        isVeg
          ? 'border-leaf/30 bg-leaf/10 text-leaf-dark'
          : 'border-maroon/30 bg-maroon/10 text-maroon-dark',
        className
      )}
    >
      <span
        className={cn(
          'flex h-3.5 w-3.5 items-center justify-center rounded-[2px] border',
          isVeg ? 'border-leaf' : 'border-maroon'
        )}
        aria-hidden="true"
      >
        {isVeg ? (
          <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
        ) : (
          <span className="h-0 w-0 border-b-[6px] border-l-[4px] border-r-[4px] border-b-maroon border-l-transparent border-r-transparent" />
        )}
      </span>
      <span>{label}</span>
    </span>
  );
}
