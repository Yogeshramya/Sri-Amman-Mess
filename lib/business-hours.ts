import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
  type DayOfWeek,
} from '@/config/business';

export interface OpenStatusResult {
  configured: boolean;
  isOpen: boolean;
  todayHours: string | null;
}

const WEEKDAY_MAP: Record<string, DayOfWeek> = {
  monday: 'monday',
  tuesday: 'tuesday',
  wednesday: 'wednesday',
  thursday: 'thursday',
  friday: 'friday',
  saturday: 'saturday',
  sunday: 'sunday',
};

function parseMinutes(hhmm: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(hhmm.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return hours * 60 + minutes;
}

/**
 * Computes live Open/Closed status using the configured schedule and Asia/Kolkata timezone.
 * Returns { configured: false } when working hours have not yet been supplied.
 */
export function getRestaurantOpenStatus(
  now: Date = new Date(),
  config: BusinessConfig = defaultBusinessConfig
): OpenStatusResult {
  const schedule = config.hours.schedule;
  if (!schedule || schedule.length === 0) {
    return {
      configured: false,
      isOpen: false,
      todayHours: null,
    };
  }

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: config.hours.timezone,
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value.toLowerCase() ?? '';
  const hourPart = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minutePart = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const dayKey = WEEKDAY_MAP[weekdayPart];
  if (!dayKey) {
    return { configured: false, isOpen: false, todayHours: null };
  }

  const entry = schedule.find((item) => item.day === dayKey);
  if (!entry) {
    return { configured: false, isOpen: false, todayHours: null };
  }

  if (entry.isClosed || !entry.open || !entry.close) {
    return {
      configured: true,
      isOpen: false,
      todayHours: null,
    };
  }

  const openMinutes = parseMinutes(entry.open);
  const closeMinutes = parseMinutes(entry.close);
  if (openMinutes === null || closeMinutes === null) {
    return { configured: false, isOpen: false, todayHours: null };
  }

  const currentMinutes = (hourPart === 24 ? 0 : hourPart) * 60 + minutePart;
  const isOpen =
    closeMinutes >= openMinutes
      ? currentMinutes >= openMinutes && currentMinutes < closeMinutes
      : currentMinutes >= openMinutes || currentMinutes < closeMinutes;

  return {
    configured: true,
    isOpen,
    todayHours: `${entry.open} – ${entry.close}`,
  };
}

export function hasWorkingHoursDisplay(
  config: BusinessConfig = defaultBusinessConfig
): boolean {
  return Boolean(
    config.hours.displayWorkingHours.en.trim() ||
      config.hours.displayWorkingHours.ta.trim() ||
      config.hours.breakfastTimings.en.trim() ||
      config.hours.lunchTimings.en.trim() ||
      config.hours.schedule.length > 0
  );
}
