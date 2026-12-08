import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { MenuExplorer } from '@/components/menu/MenuExplorer';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageTracker } from '@/components/seo/PageTracker';
import {
  getPublicBusinessConfig,
  getPublicMenuItems,
  getPublicSeoOverride,
} from '@/lib/data-service';
import { getDictionary } from '@/lib/dictionary';
import {
  buildBreadcrumbJsonLd,
  buildMenuJsonLd,
  buildPageMetadata,
} from '@/lib/seo';
import { getLocationLabel } from '@/lib/utils';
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
    getPublicSeoOverride('menu'),
  ]);
  const loc = getLocationLabel(locale, config);

  const defaultTitle =
    locale === 'ta'
      ? `முழு உணவு மெனு | ${config.name.ta}`
      : `Food Menu${loc ? ` in ${loc}` : ''} | ${config.name.en}`;

  const defaultDescription =
    locale === 'ta'
      ? `${config.name.ta} உணவகத்தின் காலை உணவு, சைவ மதிய உணவு, அசைவ மதிய உணவு மற்றும் ஸ்பெஷல் மீன் வறுவல் முழு மெனு.`
      : `Browse the complete food menu at ${config.name.en}${loc ? ` in ${loc}` : ''} including breakfast, vegetarian meals, non-vegetarian meals, and signature fish fry.`;

  return buildPageMetadata({
    locale,
    path: '/menu',
    title: seoOverride?.title[locale]?.trim() || defaultTitle,
    description: seoOverride?.description[locale]?.trim() || defaultDescription,
    image: seoOverride?.ogImage || undefined,
    keywords: seoOverride?.keywords[locale] || undefined,
    config,
  });
}

export default async function MenuPage({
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

  return (
    <>
      <PageTracker eventName="view_menu" locale={locale} />
      <JsonLd data={buildMenuJsonLd(locale, menuItems, config)} />
      <JsonLd
        data={buildBreadcrumbJsonLd(
          locale,
          [
            { name: dict.common.breadcrumbsHome, path: '' },
            { name: dict.nav.menu, path: '/menu' },
          ],
          config
        )}
      />

      <section className="bg-maroon-dark py-12 text-cream sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            locale={locale}
            homeLabel={dict.common.breadcrumbsHome}
            items={[{ label: dict.nav.menu }]}
            dark
          />
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {dict.menuPage.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-cream/90 sm:text-lg">
            {dict.menuPage.subtitle}
          </p>
        </div>
      </section>

      <section className="bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MenuExplorer
            items={menuItems}
            locale={locale}
            dict={dict}
            config={config}
          />
        </div>
      </section>

      <FinalCtaSection locale={locale} dict={dict} config={config} />
    </>
  );
}
