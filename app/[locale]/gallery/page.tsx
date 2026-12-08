import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  getPublicBusinessConfig,
  getPublicGalleryItems,
  getPublicSeoOverride,
} from '@/lib/data-service';
import { getDictionary } from '@/lib/dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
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
    getPublicSeoOverride('gallery'),
  ]);

  const defaultTitle =
    locale === 'ta'
      ? `உணவுப் படத்தொகுப்பு | ${config.name.ta}`
      : `Food & Restaurant Gallery | ${config.name.en}`;

  const defaultDescription =
    locale === 'ta'
      ? `${config.name.ta} உணவகத்தின் காலை உணவு, சைவ மற்றும் அசைவ மதிய உணவு, ஸ்பெஷல் மீன் வறுவல் மற்றும் உணவகப் படங்கள்.`
      : `View photos of traditional South Indian breakfast, vegetarian meals, non-vegetarian meals, signature fish fry, and dining space at ${config.name.en}.`;

  return buildPageMetadata({
    locale,
    path: '/gallery',
    title: seoOverride?.title[locale]?.trim() || defaultTitle,
    description: seoOverride?.description[locale]?.trim() || defaultDescription,
    image: seoOverride?.ogImage || '/images/restaurant/hero-banana-leaf.jpg',
    keywords: seoOverride?.keywords[locale] || undefined,
    config,
  });
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ta' ? 'ta' : 'en';
  const dict = getDictionary(locale);

  const [config, galleryItems] = await Promise.all([
    getPublicBusinessConfig(),
    getPublicGalleryItems(),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(
          locale,
          [
            { name: dict.common.breadcrumbsHome, path: '' },
            { name: dict.nav.gallery, path: '/gallery' },
          ],
          config
        )}
      />

      <section className="bg-maroon-dark py-12 text-cream sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            locale={locale}
            homeLabel={dict.common.breadcrumbsHome}
            items={[{ label: dict.nav.gallery }]}
            dark
          />
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {dict.gallerySection.heading}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-cream/90 sm:text-lg">
            {dict.gallerySection.subheading}
          </p>
        </div>
      </section>

      <section className="bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid
            items={galleryItems}
            locale={locale}
            dict={dict}
            showFilters
          />
        </div>
      </section>

      <FinalCtaSection locale={locale} dict={dict} config={config} />
    </>
  );
}
