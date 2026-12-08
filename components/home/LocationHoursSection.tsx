'use client';

import { useEffect, useRef, useState } from 'react';
import { Clock, MapPin, Phone, Utensils } from 'lucide-react';
import {
  CallButton,
  DirectionsButton,
  WhatsAppButton,
} from '@/components/common/ActionButtons';
import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
} from '@/config/business';
import {
  getRestaurantOpenStatus,
  hasWorkingHoursDisplay,
} from '@/lib/business-hours';
import type { Dictionary } from '@/lib/dictionary';
import {
  cn,
  getFormattedAddress,
  hasAddress,
  hasGoogleMapsEmbed,
  hasPhone,
  pickLocale,
} from '@/lib/utils';
import type { Locale } from '@/types';

interface LocationHoursSectionProps {
  locale: Locale;
  dict: Dictionary;
  config?: BusinessConfig;
}

export function LocationHoursSection({
  locale,
  dict,
  config = defaultBusinessConfig,
}: LocationHoursSectionProps) {
  const [mapVisible, setMapVisible] = useState(false);
  const [openStatus, setOpenStatus] = useState(() =>
    getRestaurantOpenStatus(new Date(), config)
  );
  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setOpenStatus(getRestaurantOpenStatus(new Date(), config));
    const timer = window.setInterval(() => {
      setOpenStatus(getRestaurantOpenStatus(new Date(), config));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [config]);

  useEffect(() => {
    if (!hasGoogleMapsEmbed(config) || mapVisible) return;
    const node = mapContainerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMapVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [config, mapVisible]);

  const address = getFormattedAddress(locale, config);
  const workingHours = pickLocale(config.hours.displayWorkingHours, locale);
  const breakfastHours = pickLocale(config.hours.breakfastTimings, locale);
  const lunchHours = pickLocale(config.hours.lunchTimings, locale);

  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-maroon">
            {dict.locationSection.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
            {dict.locationSection.heading}
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-3xl border border-maroon/12 bg-white p-6 shadow-card sm:p-8 lg:col-span-5">
            <div className="space-y-5">
              {openStatus.configured && (
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold',
                      openStatus.isOpen
                        ? 'bg-leaf text-white'
                        : 'bg-maroon text-white'
                    )}
                  >
                    <span
                      className={cn(
                        'h-2 w-2 rounded-full',
                        openStatus.isOpen ? 'bg-gold-light' : 'bg-cream/70'
                      )}
                    />
                    {openStatus.isOpen
                      ? dict.locationSection.openNow
                      : dict.locationSection.closedNow}
                  </span>
                  <span className="text-xs text-ink-muted">
                    {dict.locationSection.timezoneNote}
                  </span>
                </div>
              )}

              {hasAddress(config) && (
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-maroon"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      {dict.locationSection.addressLabel}
                    </p>
                    <p className="mt-1 text-base font-medium text-ink">
                      {address}
                    </p>
                  </div>
                </div>
              )}

              {hasPhone(config) && (
                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-1 h-5 w-5 shrink-0 text-maroon"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      {dict.locationSection.phoneLabel}
                    </p>
                    <a
                      href={`tel:${config.contact.phone.replace(/[^\d+]/g, '')}`}
                      className="mt-1 inline-block text-base font-semibold text-maroon hover:underline"
                    >
                      {config.contact.phone}
                    </a>
                  </div>
                </div>
              )}

              {hasWorkingHoursDisplay(config) && (
                <div className="space-y-3 border-t border-maroon/10 pt-4">
                  {workingHours && (
                    <div className="flex items-start gap-3">
                      <Clock
                        className="mt-1 h-5 w-5 shrink-0 text-maroon"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                          {dict.locationSection.hoursLabel}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-ink">
                          {workingHours}
                        </p>
                      </div>
                    </div>
                  )}

                  {breakfastHours && (
                    <div className="flex items-start gap-3">
                      <Utensils
                        className="mt-1 h-5 w-5 shrink-0 text-leaf"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                          {dict.locationSection.breakfastHoursLabel}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-ink">
                          {breakfastHours}
                        </p>
                      </div>
                    </div>
                  )}

                  {lunchHours && (
                    <div className="flex items-start gap-3">
                      <Utensils
                        className="mt-1 h-5 w-5 shrink-0 text-leaf"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                          {dict.locationSection.lunchHoursLabel}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-ink">
                          {lunchHours}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {!hasAddress(config) &&
                !hasPhone(config) &&
                !hasWorkingHoursDisplay(config) && (
                  <p className="rounded-2xl border border-gold/40 bg-cream p-4 text-sm text-ink-muted">
                    {dict.locationSection.detailsPending}
                  </p>
                )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 pt-4">
              <DirectionsButton
                label={dict.locationSection.directionsBtn}
                locale={locale}
                config={config}
                placement="location_section"
                variant="gold"
                unavailableTitle={dict.common.unavailableContact}
              />
              <CallButton
                label={dict.locationSection.callBtn}
                locale={locale}
                config={config}
                placement="location_section"
                variant="primary"
                unavailableTitle={dict.common.unavailableContact}
              />
              <WhatsAppButton
                label={dict.locationSection.whatsappBtn}
                locale={locale}
                config={config}
                placement="location_section"
                variant="leaf"
                unavailableTitle={dict.common.unavailableContact}
              />
            </div>
          </div>

          <div
            ref={mapContainerRef}
            className="relative min-h-[320px] overflow-hidden rounded-3xl border border-maroon/12 bg-cream-dark shadow-card lg:col-span-7"
          >
            {hasGoogleMapsEmbed(config) ? (
              mapVisible ? (
                <iframe
                  title={`${pickLocale(config.name, locale)} Google Map`}
                  src={config.maps.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[340px] w-full border-0"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full min-h-[340px] items-center justify-center p-6 text-sm text-ink-muted">
                  Loading map...
                </div>
              )
            ) : (
              <div className="bg-banana-leaf-subtle flex h-full min-h-[340px] flex-col items-center justify-center p-8 text-center">
                <MapPin className="h-10 w-10 text-maroon/60" aria-hidden="true" />
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
                  {dict.locationSection.mapPlaceholder}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
