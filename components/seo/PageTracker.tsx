'use client';

import { useEffect } from 'react';
import { trackEvent, type AnalyticsEventName } from '@/lib/analytics';
import type { Locale } from '@/types';

interface PageTrackerProps {
  eventName: AnalyticsEventName;
  locale: Locale;
}

export function PageTracker({ eventName, locale }: PageTrackerProps) {
  useEffect(() => {
    trackEvent(eventName, { locale });
  }, [eventName, locale]);

  return null;
}
