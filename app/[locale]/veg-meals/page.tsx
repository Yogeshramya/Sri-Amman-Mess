import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import {
  CallButton,
  DirectionsButton,
} from '@/components/common/ActionButtons';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { FoodTypeBadge } from '@/components/common/FoodBadge';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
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
    getPublicSeoOverride('veg-meals'),
  ]);
  const loc = getLocationLabel(locale, config);

  const defaultTitle =
    locale === 'ta'
      ? `${loc ? `${loc} பகுதியில் ` : ''}சைவ மதிய உணவு | ${config.name.ta}`
      : `Veg Meals${loc ? ` in ${loc}` : ''} | ${config.name.en}`;

  const defaultDescription =
    locale === 'ta'
      ? `${config.name.ta} உணவகத்தில் பாரம்பரிய தென்னிந்திய சைவ மதிய உணவைச் சுவைத்து மகிழுங்கள். மதிய உணவு மற்றும் அமைவிடம் பற்றி அறியவும்.`
      : `Enjoy traditional South Indian vegetarian meals at ${config.name.en}${loc ? ` in ${loc}` : ''}. View our lunch menu, available side dishes and restaurant location.`;

  return buildPageMetadata({
    locale,
    path: '/veg-meals',
    title: seoOverride?.title[locale]?.trim() || defaultTitle,
    description: seoOverride?.description[locale]?.trim() || defaultDescription,
    image: seoOverride?.ogImage || '/images/veg-meals/veg-meals.jpg',
    keywords: seoOverride?.keywords[locale] || undefined,
    config,
  });
}

export default async function VegMealsPage({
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
  const loc = getLocationLabel(locale, config);

  const h1Text =
    locale === 'ta'
      ? `${loc ? `${loc} பகுதியில் ` : ''}பாரம்பரிய சைவ மதிய உணவு`
      : `Traditional Vegetarian Meals${loc ? ` in ${loc}` : ''}`;

  const vegItems = menuItems.filter(
    (item) =>
      item.category === 'veg-meals' ||
      (item.category === 'side-dishes' && item.foodType === 'veg')
  );
  const mainVegMeal = vegItems[0];
  const vegSideDishes = vegItems.slice(1);
  const lunchTimings = pickLocale(config.hours.lunchTimings, locale);

  return (
    <>
      <PageTracker eventName="view_veg_meals" locale={locale} />
      <JsonLd
        data={buildBreadcrumbJsonLd(
          locale,
          [
            { name: dict.common.breadcrumbsHome, path: '' },
            { name: dict.nav.vegMeals, path: '/veg-meals' },
          ],
          config
        )}
      />

      <section className="bg-gradient-to-br from-leaf-dark via-leaf to-leaf-dark py-14 text-cream sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            locale={locale}
            homeLabel={dict.common.breadcrumbsHome}
            items={[{ label: dict.nav.vegMeals }]}
            dark
          />
          <div className="mb-3">
            <FoodTypeBadge
              foodType="veg"
              label={dict.common.veg}
              className="border-white/30 bg-white/95"
            />
          </div>
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {h1Text}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-cream/90 sm:text-lg">
            {dict.lunchSection.vegSubheading}
          </p>

          {lunchTimings && (
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-black/25 px-4 py-2 text-sm text-gold-light">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>
                {dict.locationSection.lunchHoursLabel}: {lunchTimings}
              </span>
            </div>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <DirectionsButton
              label={dict.locationSection.directionsBtn}
              locale={locale}
              config={config}
              placement="veg_meals_hero"
              variant="gold"
              surface="dark"
              unavailableTitle={dict.common.unavailableContact}
            />
            <CallButton
              label={dict.locationSection.callBtn}
              locale={locale}
              config={config}
              placement="veg_meals_hero"
              variant="outline"
              surface="dark"
              unavailableTitle={dict.common.unavailableContact}
            />
          </div>
        </div>
      </section>

      <section className="bg-cream py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {mainVegMeal && (
            <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-leaf/20 bg-white p-6 shadow-card sm:p-8 lg:grid-cols-12">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-cream-dark lg:col-span-6">
                <Image
                  src={resolveMediaUrl(mainVegMeal.image)}
                  alt={pickLocale(mainVegMeal.imageAlt, locale)}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-4 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <FoodTypeBadge foodType="veg" label={dict.common.veg} />
                  <span className="rounded-full bg-leaf px-3 py-0.5 text-xs font-semibold text-white">
                    {mainVegMeal.isAvailable
                      ? dict.common.available
                      : dict.common.unavailable}
                  </span>
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                    {pickLocale(mainVegMeal.name, locale)}
                  </h2>
                  <p className="mt-1 font-tamil text-base font-medium text-leaf-dark">
                    {locale === 'en' ? mainVegMeal.name.ta : mainVegMeal.name.en}
                  </p>
                </div>
                <p className="text-base leading-relaxed text-ink-muted">
                  {pickLocale(mainVegMeal.description, locale)}
                </p>
                {formatInrPrice(mainVegMeal.price) !== null && (
                  <p className="font-heading text-2xl font-bold text-maroon">
                    {formatInrPrice(mainVegMeal.price)}
                  </p>
                )}
              </div>
            </div>
          )}

          {vegSideDishes.length > 0 && (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {vegSideDishes.map((item) => (
                <MenuItemCard key={item.id} item={item} locale={locale} dict={dict} />
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-leaf/20 bg-white p-6 shadow-sm">
            <p className="text-sm text-ink-muted">{dict.lunchSection.sideDishesNote}</p>
            <Link
              href={`/${locale}/menu`}
              className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-maroon hover:underline"
            >
              <span>{dict.finalCta.menuBtn}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection locale={locale} dict={dict} config={config} />
    </>
  );
}
