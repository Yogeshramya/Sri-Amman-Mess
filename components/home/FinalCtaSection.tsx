import Link from 'next/link';
import { UtensilsCrossed } from 'lucide-react';
import { CallButton, DirectionsButton } from '@/components/common/ActionButtons';
import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
} from '@/config/business';
import { KolamDivider } from '@/components/common/KolamDivider';
import type { Dictionary } from '@/lib/dictionary';
import type { Locale } from '@/types';

interface FinalCtaSectionProps {
  locale: Locale;
  dict: Dictionary;
  config?: BusinessConfig;
}

export function FinalCtaSection({
  locale,
  dict,
  config = defaultBusinessConfig,
}: FinalCtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark py-16 text-cream sm:py-20">
      <div className="bg-kolam-dots pointer-events-none absolute inset-0 opacity-25" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <KolamDivider dark />
        <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
          {dict.finalCta.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream/90 sm:text-lg">
          {dict.finalCta.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/${locale}/contact`}
            className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-ink shadow-sm transition-colors hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {dict.finalCta.visitBtn}
          </Link>

          <DirectionsButton
            label={dict.finalCta.directionsBtn}
            locale={locale}
            config={config}
            placement="final_cta"
            variant="outline"
            surface="dark"
            unavailableTitle={dict.common.unavailableContact}
          />

          <Link
            href={`/${locale}/menu`}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-maroon shadow-sm transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <UtensilsCrossed className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{dict.finalCta.menuBtn}</span>
          </Link>

          <CallButton
            label={dict.finalCta.callBtn}
            locale={locale}
            config={config}
            placement="final_cta"
            variant="leaf"
            surface="dark"
            unavailableTitle={dict.common.unavailableContact}
          />
        </div>
      </div>
    </section>
  );
}
