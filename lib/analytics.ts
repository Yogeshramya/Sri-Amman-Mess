'use client';

export type AnalyticsEventName =
  | 'click_call'
  | 'click_whatsapp'
  | 'click_directions'
  | 'view_menu'
  | 'view_breakfast'
  | 'view_veg_meals'
  | 'view_nonveg_meals'
  | 'view_fish_fry'
  | 'click_google_reviews'
  | 'change_language';

declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      targetOrEvent: string | Date,
      params?: Record<string, string | number | boolean>
    ) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Tracks non-PII interaction events in Google Analytics 4.
 * Never pass phone numbers, message bodies, or personal data.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', eventName, {
    ...params,
  });
}
