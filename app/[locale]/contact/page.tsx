import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { WhatsAppEnquiryForm } from '@/components/contact/WhatsAppEnquiryForm';
import { LocationHoursSection } from '@/components/home/LocationHoursSection';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  getPublicBusinessConfig,
  getPublicSeoOverride,
} from '@/lib/data-service';
import { getDictionary } from '@/lib/dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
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
    getPublicSeoOverride('contact'),
  ]);
  const loc = getLocationLabel(locale, config);

  const defaultTitle =
    locale === 'ta'
      ? `தொடர்பு & வழிகாட்டுதல் | ${config.name.ta}`
      : `Contact & Directions | ${config.name.en}`;

  const defaultDescription =
    locale === 'ta'
      ? `${config.name.ta} உணவகத்தின் முகவரி, திறந்திருக்கும் நேரம், தொலைபேசி மற்றும் வாட்ஸ்அப் தொடர்பு விவரங்கள்.`
      : `Find address, opening hours, Google Maps directions, phone number, and WhatsApp enquiry for ${config.name.en}${loc ? ` in ${loc}` : ''}.`;

  return buildPageMetadata({
    locale,
    path: '/contact',
    title: seoOverride?.title[locale]?.trim() || defaultTitle,
    description: seoOverride?.description[locale]?.trim() || defaultDescription,
    image: seoOverride?.ogImage || undefined,
    keywords: seoOverride?.keywords[locale] || undefined,
    config,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ta' ? 'ta' : 'en';
  const dict = getDictionary(locale);
  const config = await getPublicBusinessConfig();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(
          locale,
          [
            { name: dict.common.breadcrumbsHome, path: '' },
            { name: dict.nav.contact, path: '/contact' },
          ],
          config
        )}
      />

      <section className="bg-maroon-dark py-12 text-cream sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            locale={locale}
            homeLabel={dict.common.breadcrumbsHome}
            items={[{ label: dict.nav.contact }]}
            dark
          />
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {dict.contactPage.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-cream/90 sm:text-lg">
            {dict.contactPage.subtitle}
          </p>
        </div>
      </section>

      <LocationHoursSection locale={locale} dict={dict} config={config} />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <WhatsAppEnquiryForm locale={locale} dict={dict} config={config} />
        </div>
      </section>

      <div className="border-t border-maroon/10">
        <ReviewsSection locale={locale} dict={dict} config={config} />
      </div>
    </>
  );
}
