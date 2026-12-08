import { cn } from '@/lib/utils';

interface KolamDividerProps {
  className?: string;
  dark?: boolean;
}

export function KolamDivider({ className, dark = false }: KolamDividerProps) {
  const strokeColor = dark ? '#D4A64A' : '#B58932';
  return (
    <div
      className={cn('flex items-center justify-center gap-3 py-2', className)}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-gold/50 sm:w-20" />
      <svg
        width="36"
        height="24"
        viewBox="0 0 36 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 2L24 12L18 22L12 12L18 2Z"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <circle cx="18" cy="12" r="2.2" fill={strokeColor} />
        <circle cx="6" cy="12" r="1.5" fill={strokeColor} />
        <circle cx="30" cy="12" r="1.5" fill={strokeColor} />
      </svg>
      <span className="h-px w-12 bg-gold/50 sm:w-20" />
    </div>
  );
}
