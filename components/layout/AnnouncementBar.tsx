import { Sparkles } from 'lucide-react';
import type { Dictionary } from '@/lib/dictionary';

interface AnnouncementBarProps {
  dict: Dictionary;
}

export function AnnouncementBar({ dict }: AnnouncementBarProps) {
  return (
    <div className="bg-maroon-dark px-4 py-2 text-center text-xs font-medium text-cream sm:text-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
        <p>{dict.announcement}</p>
      </div>
    </div>
  );
}
