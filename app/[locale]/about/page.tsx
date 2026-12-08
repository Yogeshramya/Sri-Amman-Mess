import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  CallButton,
  DirectionsButton,
} from '@/components/common/ActionButtons';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { KolamDivider } from '@/components/common/KolamDivider';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  getPublicBusinessConfig,
  getPublicSeoOverride,
} from '@/lib/data-service';
import { getDictionary } from '@/lib/dictionary';
import { resolveMediaUrl } from '@/lib/media';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { getFormattedAddress, hasAddress, pickLocale } from '@/lib/utils';
import type { Locale } from '@/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ta' ? 'ta' : 'en';
  const [config, seoOverride] = await Promise.all([
    getPublicBusinessConfig(),
    getPublicSeoOverride('about'),
  ]);

  const defaultTitle =
    locale === 'ta'
      ? `எங்களைப் பற்றி | ${config.name.ta}`
      : `About Us | ${config.name.en}`;

  const defaultDescription = pickLocale(config.description, locale);

  return buildPageMetadata({
    locale,
    path: '/about',
    title: seoOverride?.title[locale]?.trim() || defaultTitle,
    description: seoOverride?.description[locale]?.trim() || defaultDescription,
    image: seoOverride?.ogImage || '/images/restaurant/dining-interior.jpg',
    keywords: seoOverride?.keywords[locale] || undefined,
    config,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ta' ? 'ta' : 'en';
  const dict = getDictionary(locale);
  const config = await getPublicBusinessConfig();
  const address = getFormattedAddress(locale, config);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(
          locale,
          [
            { name: dict.common.breadcrumbsHome, path: '' },
            { name: dict.nav.about, path: '/about' },
          ],
          config
        )}
      />

      <section className="bg-maroon-dark py-12 text-cream sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            locale={locale}
            homeLabel={dict.common.breadcrumbsHome}
            items={[{ label: dict.nav.about }]}
            dark
          />
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {dict.aboutPage.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-cream/90 sm:text-lg">
            {dict.aboutPage.subtitle}
          </p>
        </div>
      </section>

      <section className="bg-cream py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-heading text-2xl font-bold text-maroon sm:text-3xl">
                {dict.aboutPage.identityHeading}
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                {dict.aboutPage.identityBody}
              </p>

              <KolamDivider className="justify-start" />

              <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                {dict.aboutPage.offeringsHeading}
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                {dict.aboutPage.offeringsBody}
              </p>

              {hasAddress(config) && (
                <div className="rounded-2xl border border-maroon/15 bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-maroon">
                    {dict.locationSection.addressLabel}
                  </p>
                  <p className="mt-1 text-base font-medium text-ink">{address}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={`/${locale}/fish-fry`}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white hover:bg-maroon-dark"
                >
                  <span>{dict.fishFrySection.viewMenuCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <DirectionsButton
                  label={dict.locationSection.directionsBtn}
                  locale={locale}
                  config={config}
                  placement="about_page"
                  variant="gold"
                  unavailableTitle={dict.common.unavailableContact}
                />
                <CallButton
                  label={dict.locationSection.callBtn}
                  locale={locale}
                  config={config}
                  placement="about_page"
                  variant="secondary"
                  unavailableTitle={dict.common.unavailableContact}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-maroon/12 shadow-card">
                <Image
                  src={resolveMediaUrl('/images/restaurant/dining-interior.jpg')}
                  alt={
                    locale === 'ta'
                      ? 'ஸ்ரீ அம்மன் மெஸ் உணவகத்தின் உள்பகுதி'
                      : 'Dining room interior at Sri Amman Mess'
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-maroon/12 shadow-card">
                <Image
                  src={resolveMediaUrl('/images/restaurant/exterior.jpg')}
                  alt={
                    locale === 'ta'
                      ? 'ஸ்ரீ அம்மன் மெஸ் உணவகத்தின் வெளிப்புறம்'
                      : 'Restaurant exterior of Sri Amman Mess'
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-maroon/12 shadow-card sm:col-span-2">
                <Image
                  src={resolveMediaUrl('/images/restaurant/hero-banana-leaf.jpg')}
                  alt={
                    locale === 'ta'
                      ? 'வாழை இலையில் பரிமாறப்படும் பாரம்பரிய உணவு'
                      : 'Traditional South Indian banana leaf meal at Sri Amman Mess'
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection locale={locale} dict={dict} config={config} />
    </>
  );
}
