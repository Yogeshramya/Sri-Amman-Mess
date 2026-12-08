import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award } from 'lucide-react';
import {
  CallButton,
  DirectionsButton,
} from '@/components/common/ActionButtons';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { FoodTypeBadge } from '@/components/common/FoodBadge';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { MenuItemCard } from '@/components/menu/MenuItemCard';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageTracker } from '@/components/seo/PageTracker';
import {
  getPublicBusinessConfig,
  getPublicMenuItems,
  getPublicSeoOverride,
} from '@/lib/data-service';
import { getDictionary } from '@/lib/dictionary';
import { resolveMediaUrl } from '@/lib/media';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { formatInrPrice, getLocationLabel, pickLocale } from '@/lib/utils';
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
    getPublicSeoOverride('fish-fry'),
  ]);
  const loc = getLocationLabel(locale, config);

  const defaultTitle =
    locale === 'ta'
      ? `${loc ? `${loc} பகுதியில் ` : ''}பாரம்பரிய மீன் வறுவல் | ${config.name.ta}`
      : `Traditional Fish Fry${loc ? ` in ${loc}` : ''} | ${config.name.en}`;

  const defaultDescription =
    locale === 'ta'
      ? `${config.name.ta} உணவகத்தில் எங்கள் ஸ்பெஷல் மீன் வறுவல் மற்றும் பாரம்பரிய அசைவ மதிய உணவைச் சுவைத்து மகிழுங்கள்.`
      : `Enjoy signature fish fry at ${config.name.en}${loc ? ` in ${loc}` : ''}. Discover our traditional South Indian non-veg lunch, side dishes and restaurant location.`;

  return buildPageMetadata({
    locale,
    path: '/fish-fry',
    title: seoOverride?.title[locale]?.trim() || defaultTitle,
    description: seoOverride?.description[locale]?.trim() || defaultDescription,
    image: seoOverride?.ogImage || '/images/fish-fry/signature-fish-fry.jpg',
    keywords: seoOverride?.keywords[locale] || undefined,
    config,
  });
}

export default async function FishFryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ta' ? 'ta' : 'en';
  const dict = getDictionary(locale);

  const [config, menuItems] = await Promise.all([
    getPublicBusinessConfig(),
    getPublicMenuItems(),
  ]);

  const fishFryItem = menuItems.find((item) => item.slug === 'fish-fry');
  const relatedNonVeg = menuItems.filter(
    (item) => item.category === 'non-veg-meals'
  );
  const price = fishFryItem ? formatInrPrice(fishFryItem.price) : null;

  const h1Text =
    locale === 'ta'
      ? 'ஸ்ரீ அம்மன் மெஸ்ஸின் ஸ்பெஷல் மீன் வறுவல்'
      : 'Signature Fish Fry at Sri Amman Mess';

  return (
    <>
      <PageTracker eventName="view_fish_fry" locale={locale} />
      <JsonLd
        data={buildBreadcrumbJsonLd(
          locale,
          [
            { name: dict.common.breadcrumbsHome, path: '' },
            { name: dict.nav.fishFry, path: '/fish-fry' },
          ],
          config
        )}
      />

      <section className="bg-ink py-14 text-cream sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            locale={locale}
            homeLabel={dict.common.breadcrumbsHome}
            items={[{ label: dict.nav.fishFry }]}
            dark
          />

          <div className="mt-4 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-2 border-gold/50 shadow-2xl">
                <Image
                  src={resolveMediaUrl(
                    fishFryItem?.image || '/images/fish-fry/signature-fish-fry.jpg'
                  )}
                  alt={
                    fishFryItem
                      ? pickLocale(fishFryItem.imageAlt, locale)
                      : h1Text
                  }
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-3.5 py-1 text-xs font-semibold text-gold-light">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  {dict.common.signature}
                </span>
                <FoodTypeBadge
                  foodType="non-veg"
                  label={dict.common.nonVeg}
                  className="border-white/30 bg-white/95"
                />
                {fishFryItem && (
                  <span className="rounded-full bg-leaf px-3 py-1 text-xs font-semibold text-white">
                    {fishFryItem.isAvailable
                      ? dict.common.available
                      : dict.common.unavailable}
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                {h1Text}
              </h1>

              <p className="mt-2 font-tamil text-lg font-medium text-gold-light">
                {locale === 'en' ? 'எங்கள் ஸ்பெஷல் மீன் வறுவல்' : 'Signature Fish Fry'}
              </p>

              <p className="mt-4 text-base leading-relaxed text-cream/85 sm:text-lg">
                {fishFryItem
                  ? pickLocale(fishFryItem.description, locale)
                  : dict.fishFrySection.description}
              </p>

              {price !== null && (
                <p className="mt-4 font-heading text-2xl font-bold text-gold-light">
                  {price}
                </p>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <DirectionsButton
                  label={dict.locationSection.directionsBtn}
                  locale={locale}
                  config={config}
                  placement="fish_fry_page"
                  variant="gold"
                  surface="dark"
                  unavailableTitle={dict.common.unavailableContact}
                />
                <CallButton
                  label={dict.fishFrySection.callCta}
                  locale={locale}
                  config={config}
                  placement="fish_fry_page"
                  variant="leaf"
                  surface="dark"
                  unavailableTitle={dict.common.unavailableContact}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedNonVeg.length > 0 && (
        <section className="bg-cream py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                {locale === 'ta'
                  ? 'தொடர்புடைய அசைவ உணவுகள்'
                  : 'Related Non-Vegetarian Meals'}
              </h2>
              <Link
                href={`/${locale}/non-veg-meals`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-maroon hover:underline"
              >
                <span>{dict.lunchSection.nonVegExplore}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            {relatedNonVeg.length === 1 ? (
              <div className="mt-8 grid items-center gap-8 overflow-hidden rounded-3xl border border-maroon/12 bg-white p-6 shadow-card sm:p-8 lg:grid-cols-12">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-cream-dark lg:col-span-5">
                  <Image
                    src={resolveMediaUrl(relatedNonVeg[0].image)}
                    alt={pickLocale(relatedNonVeg[0].imageAlt, locale)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-4 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <FoodTypeBadge
                      foodType={relatedNonVeg[0].foodType}
                      label={dict.common.nonVeg}
                    />
                    <span className="rounded-full bg-leaf px-3 py-0.5 text-xs font-semibold text-white">
                      {relatedNonVeg[0].isAvailable
                        ? dict.common.available
                        : dict.common.unavailable}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-ink">
                      {pickLocale(relatedNonVeg[0].name, locale)}
                    </h3>
                    <p className="mt-0.5 font-tamil text-sm font-medium text-maroon-dark">
                      {locale === 'en'
                        ? relatedNonVeg[0].name.ta
                        : relatedNonVeg[0].name.en}
                    </p>
                  </div>
                  <p className="text-base leading-relaxed text-ink-muted">
                    {pickLocale(relatedNonVeg[0].description, locale)}
                  </p>
                  {formatInrPrice(relatedNonVeg[0].price) !== null && (
                    <p className="font-heading text-xl font-bold text-maroon">
                      {formatInrPrice(relatedNonVeg[0].price)}
                    </p>
                  )}
                  <Link
                    href={`/${locale}/non-veg-meals`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
                  >
                    <span>{dict.lunchSection.nonVegExplore}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedNonVeg.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    locale={locale}
                    dict={dict}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <ReviewsSection locale={locale} dict={dict} config={config} />
    </>
  );
}
