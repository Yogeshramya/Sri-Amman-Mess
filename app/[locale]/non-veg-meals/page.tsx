import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, Clock } from 'lucide-react';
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
    getPublicSeoOverride('non-veg-meals'),
  ]);
  const loc = getLocationLabel(locale, config);

  const defaultTitle =
    locale === 'ta'
      ? `${loc ? `${loc} பகுதியில் ` : ''}அசைவ மதிய உணவு | ${config.name.ta}`
      : `Non-Veg Meals${loc ? ` in ${loc}` : ''} | ${config.name.en}`;

  const defaultDescription =
    locale === 'ta'
      ? `${config.name.ta} உணவகத்தில் பாரம்பரிய அசைவ மதிய உணவு மற்றும் எங்கள் ஸ்பெஷல் மீன் வறுவலை அனுபவித்து மகிழுங்கள்.`
      : `Explore traditional non-vegetarian meals, signature fish fry and delicious side dishes at ${config.name.en}${loc ? ` in ${loc}` : ''}. View our lunch menu and directions.`;

  return buildPageMetadata({
    locale,
    path: '/non-veg-meals',
    title: seoOverride?.title[locale]?.trim() || defaultTitle,
    description: seoOverride?.description[locale]?.trim() || defaultDescription,
    image: seoOverride?.ogImage || '/images/non-veg-meals/non-veg-meals.jpg',
    keywords: seoOverride?.keywords[locale] || undefined,
    config,
  });
}

export default async function NonVegMealsPage({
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
      ? `${loc ? `${loc} பகுதியில் ` : ''}சுவையான அசைவ மதிய உணவு`
      : `Delicious Non-Veg Meals${loc ? ` in ${loc}` : ''}`;

  const nonVegItems = menuItems.filter(
    (item) =>
      item.category === 'non-veg-meals' ||
      (item.category === 'side-dishes' && item.foodType === 'non-veg')
  );
  const mainNonVegMeal = nonVegItems[0];
  const nonVegSideDishes = nonVegItems.slice(1);
  const lunchTimings = pickLocale(config.hours.lunchTimings, locale);

  return (
    <>
      <PageTracker eventName="view_nonveg_meals" locale={locale} />
      <JsonLd
        data={buildBreadcrumbJsonLd(
          locale,
          [
            { name: dict.common.breadcrumbsHome, path: '' },
            { name: dict.nav.nonVegMeals, path: '/non-veg-meals' },
          ],
          config
        )}
      />

      <section className="bg-gradient-to-br from-maroon-dark via-maroon to-maroon-dark py-14 text-cream sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            locale={locale}
            homeLabel={dict.common.breadcrumbsHome}
            items={[{ label: dict.nav.nonVegMeals }]}
            dark
          />
          <div className="mb-3">
            <FoodTypeBadge
              foodType="non-veg"
              label={dict.common.nonVeg}
              className="border-white/30 bg-white/95"
            />
          </div>
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {h1Text}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-cream/90 sm:text-lg">
            {dict.lunchSection.nonVegSubheading}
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
              placement="nonveg_meals_hero"
              variant="gold"
              surface="dark"
              unavailableTitle={dict.common.unavailableContact}
            />
            <CallButton
              label={dict.locationSection.callBtn}
              locale={locale}
              config={config}
              placement="nonveg_meals_hero"
              variant="outline"
              surface="dark"
              unavailableTitle={dict.common.unavailableContact}
            />
          </div>
        </div>
      </section>

      <section className="bg-cream py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {mainNonVegMeal && (
            <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-maroon/15 bg-white p-6 shadow-card sm:p-8 lg:grid-cols-12">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-cream-dark lg:col-span-6">
                <Image
                  src={resolveMediaUrl(mainNonVegMeal.image)}
                  alt={pickLocale(mainNonVegMeal.imageAlt, locale)}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-4 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <FoodTypeBadge foodType="non-veg" label={dict.common.nonVeg} />
                  <span className="rounded-full bg-leaf px-3 py-0.5 text-xs font-semibold text-white">
                    {mainNonVegMeal.isAvailable
                      ? dict.common.available
                      : dict.common.unavailable}
                  </span>
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                    {pickLocale(mainNonVegMeal.name, locale)}
                  </h2>
                  <p className="mt-1 font-tamil text-base font-medium text-maroon-dark">
                    {locale === 'en'
                      ? mainNonVegMeal.name.ta
                      : mainNonVegMeal.name.en}
                  </p>
                </div>
                <p className="text-base leading-relaxed text-ink-muted">
                  {pickLocale(mainNonVegMeal.description, locale)}
                </p>
                {formatInrPrice(mainNonVegMeal.price) !== null && (
                  <p className="font-heading text-2xl font-bold text-maroon">
                    {formatInrPrice(mainNonVegMeal.price)}
                  </p>
                )}
              </div>
            </div>
          )}

          {nonVegSideDishes.length > 0 && (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {nonVegSideDishes.map((item) => (
                <MenuItemCard key={item.id} item={item} locale={locale} dict={dict} />
              ))}
            </div>
          )}

          <div className="mt-10 grid items-center gap-8 overflow-hidden rounded-3xl bg-ink p-6 text-cream shadow-xl sm:p-8 lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gold/40 lg:col-span-5">
              <Image
                src={resolveMediaUrl('/images/fish-fry/signature-fish-fry.jpg')}
                alt={pickLocale(config.signatureDish, locale)}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-3 py-1 text-xs font-semibold text-gold-light">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                {dict.fishFrySection.eyebrow}
              </span>
              <h2 className="mt-3 font-heading text-2xl font-bold text-white sm:text-3xl">
                {dict.fishFrySection.heading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cream/85 sm:text-base">
                {dict.fishFrySection.description}
              </p>
              <Link
                href={`/${locale}/fish-fry`}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink hover:bg-gold-light"
              >
                <span>{dict.fishFrySection.viewMenuCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection locale={locale} dict={dict} config={config} />
    </>
  );
}
