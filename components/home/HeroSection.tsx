'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { UtensilsCrossed } from 'lucide-react';
import { CallButton, DirectionsButton } from '@/components/common/ActionButtons';
import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
} from '@/config/business';
import { trackEvent } from '@/lib/analytics';
import type { Dictionary } from '@/lib/dictionary';
import { resolveMediaUrl } from '@/lib/media';
import { pickLocale } from '@/lib/utils';
import type { Locale } from '@/types';

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
  config?: BusinessConfig;
}

export function HeroSection({
  locale,
  dict,
  config = defaultBusinessConfig,
}: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-maroon-dark via-maroon to-maroon-dark text-cream">
      <div className="bg-kolam-dots pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-dark/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-light">
            {dict.hero.badge}
          </span>

          <h1 className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {dict.hero.heading}
          </h1>

          <p className="mt-3 font-tamil text-base font-medium text-gold-light sm:text-lg">
            {pickLocale(config.tagline, locale)}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-cream/90 sm:text-lg">
            {dict.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/${locale}/menu`}
              onClick={() => trackEvent('view_menu', { locale, placement: 'hero' })}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink shadow-md transition-colors hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-maroon-dark"
            >
              <UtensilsCrossed className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{dict.hero.primaryCta}</span>
            </Link>

            <DirectionsButton
              label={dict.hero.secondaryCta}
              locale={locale}
              config={config}
              placement="hero"
              variant="outline"
              surface="dark"
              unavailableTitle={dict.common.unavailableContact}
              className="px-6 py-3"
            />

            <CallButton
              label={dict.hero.callCta}
              locale={locale}
              config={config}
              placement="hero"
              variant="leaf"
              surface="dark"
              unavailableTitle={dict.common.unavailableContact}
              className="px-6 py-3"
            />
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
          className="relative lg:col-span-6"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-2 border-gold/45 shadow-2xl">
            <Image
              src={resolveMediaUrl('/images/restaurant/hero-banana-leaf.jpg')}
              alt={
                locale === 'ta'
                  ? 'ஸ்ரீ அம்மன் மெஸ்ஸில் வாழை இலையில் பரிமாறப்படும் பாரம்பரிய தென்னிந்திய உணவு'
                  : 'Traditional South Indian meals served on a fresh banana leaf at Sri Amman Mess'
              }
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-28 bg-gradient-to-t from-black/60 via-black/20 to-transparent sm:block" />

            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className="hidden items-center gap-3 rounded-2xl border border-gold/50 bg-maroon-dark/90 p-3 shadow-xl backdrop-blur-md sm:absolute sm:bottom-4 sm:left-4 sm:flex sm:max-w-xs"
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-gold/40">
                <Image
                  src={resolveMediaUrl('/images/fish-fry/signature-fish-fry.jpg')}
                  alt={pickLocale(config.signatureDish, locale)}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gold">
                  {dict.fishFrySection.eyebrow}
                </p>
                <p className="truncate font-heading text-sm font-bold text-white">
                  {pickLocale(config.signatureDish, locale)}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-gold/45 bg-maroon-dark/90 p-3 shadow-lg sm:hidden">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-gold/40">
              <Image
                src={resolveMediaUrl('/images/fish-fry/signature-fish-fry.jpg')}
                alt={pickLocale(config.signatureDish, locale)}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gold">
                {dict.fishFrySection.eyebrow}
              </p>
              <p className="truncate font-heading text-sm font-bold text-white">
                {pickLocale(config.signatureDish, locale)}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
