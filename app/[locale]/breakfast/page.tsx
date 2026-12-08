import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import {
  CallButton,
  DirectionsButton,
} from '@/components/common/ActionButtons';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { FaqAccordion } from '@/components/common/FaqAccordion';
import { KolamDivider } from '@/components/common/KolamDivider';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { MenuItemCard } from '@/components/menu/MenuItemCard';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageTracker } from '@/components/seo/PageTracker';
import { getFaqBySection } from '@/data/faq';
import {
  getPublicBusinessConfig,
  getPublicCategories,
  getPublicMenuItems,
  getPublicSeoOverride,
} from '@/lib/data-service';
import { getDictionary } from '@/lib/dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { getLocationLabel, pickLocale } from '@/lib/utils';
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
    getPublicSeoOverride('breakfast'),
  ]);
  const loc = getLocationLabel(locale, config);

  const defaultTitle =
    locale === 'ta'
      ? `${loc ? `${loc} பகுதியில் ` : ''}தென்னிந்திய காலை உணவு | ${config.name.ta}`
      : `South Indian Breakfast${loc ? ` in ${loc}` : ''} | ${config.name.en}`;

  const defaultDescription =
    locale === 'ta'
      ? `${config.name.ta} உணவகத்தில் பாரம்பரிய தென்னிந்திய காலை உணவுகளைச் சுவைத்து மகிழுங்கள். இட்லி, தோசை மற்றும் பொங்கல் மெனுவைப் பார்க்கவும்.`
      : `Enjoy traditional South Indian breakfast at ${config.name.en}${loc ? ` in ${loc}` : ''}. Explore our idly, dosa and pongal menu and visit us for your morning meal.`;

  return buildPageMetadata({
    locale,
    path: '/breakfast',
    title: seoOverride?.title[locale]?.trim() || defaultTitle,
    description: seoOverride?.description[locale]?.trim() || defaultDescription,
    image: seoOverride?.ogImage || '/images/breakfast/idly.jpg',
    keywords: seoOverride?.keywords[locale] || undefined,
    config,
  });
}

export default async function BreakfastPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ta' ? 'ta' : 'en';
  const dict = getDictionary(locale);

  const [config, menuItems, foodCategories] = await Promise.all([
    getPublicBusinessConfig(),
    getPublicMenuItems(),
    getPublicCategories(),
  ]);

  const loc = getLocationLabel(locale, config);

  const h1Text =
    locale === 'ta'
      ? `${loc ? `${loc} பகுதியில் ` : ''}பாரம்பரிய தென்னிந்திய காலை உணவு`
      : `Traditional South Indian Breakfast${loc ? ` in ${loc}` : ''}`;

  const breakfastItems = menuItems
    .filter((item) => item.category === 'breakfast')
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const relatedCategories = foodCategories.filter((c) => c.slug !== 'breakfast');
  const breakfastTimings = pickLocale(config.hours.breakfastTimings, locale);
  const faqs = getFaqBySection('breakfast', config);

  return (
    <>
      <PageTracker eventName="view_breakfast" locale={locale} />
      <JsonLd
        data={buildBreadcrumbJsonLd(
          locale,
          [
            { name: dict.common.breadcrumbsHome, path: '' },
            { name: dict.nav.breakfast, path: '/breakfast' },
          ],
          config
        )}
      />

      <section className="bg-gradient-to-br from-maroon-dark via-maroon to-maroon-dark py-14 text-cream sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            locale={locale}
            homeLabel={dict.common.breadcrumbsHome}
            items={[{ label: dict.nav.breakfast }]}
            dark
          />
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {h1Text}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-cream/90 sm:text-lg">
            {dict.breakfastSection.subheading}
          </p>

          {breakfastTimings && (
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-maroon-dark/70 px-4 py-2 text-sm text-gold-light">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>
                {dict.locationSection.breakfastHoursLabel}: {breakfastTimings}
              </span>
            </div>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <DirectionsButton
              label={dict.locationSection.directionsBtn}
              locale={locale}
              config={config}
              placement="breakfast_hero"
              variant="gold"
              surface="dark"
              unavailableTitle={dict.common.unavailableContact}
            />
            <CallButton
              label={dict.locationSection.callBtn}
              locale={locale}
              config={config}
              placement="breakfast_hero"
              variant="outline"
              surface="dark"
              unavailableTitle={dict.common.unavailableContact}
            />
          </div>
        </div>
      </section>

      <section className="bg-cream py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            {locale === 'ta'
              ? 'காலை சிற்றுண்டி வகைகள்'
              : 'Confirmed Morning Breakfast Offerings'}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {breakfastItems.map((item, idx) => (
              <MenuItemCard
                key={item.id}
                item={item}
                locale={locale}
                dict={dict}
                priority={idx === 0}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            {locale === 'ta' ? 'பிற உணவு வகைகள்' : 'Explore Related Food Categories'}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {relatedCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/${locale}${cat.href}`}
                className="group flex flex-col justify-between rounded-2xl border border-maroon/12 bg-cream/60 p-6 transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <div>
                  <h3 className="font-heading text-xl font-bold text-ink">
                    {pickLocale(cat.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">
                    {pickLocale(cat.description, locale)}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-maroon">
                  {dict.categories.exploreMenu}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
              {dict.faqSection.heading}
            </h2>
            <KolamDivider />
          </div>
          <div className="mt-8">
            <FaqAccordion items={faqs} locale={locale} />
          </div>
        </div>
      </section>

      <FinalCtaSection locale={locale} dict={dict} config={config} />
    </>
  );
}
