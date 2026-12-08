import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { getPublicBusinessConfig } from '@/lib/data-service';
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
  const config = await getPublicBusinessConfig();

  const title =
    locale === 'ta'
      ? `தனியுரிமைக் கொள்கை | ${config.name.ta}`
      : `Privacy Policy | ${config.name.en}`;

  return buildPageMetadata({
    locale,
    path: '/privacy-policy',
    title,
    description: getDictionary(locale).privacyPage.intro,
    config,
  });
}

export default async function PrivacyPolicyPage({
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
            { name: dict.nav.privacyPolicy, path: '/privacy-policy' },
          ],
          config
        )}
      />

      <section className="bg-maroon-dark py-12 text-cream">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            locale={locale}
            homeLabel={dict.common.breadcrumbsHome}
            items={[{ label: dict.nav.privacyPolicy }]}
            dark
          />
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            {dict.privacyPage.title}
          </h1>
          <p className="mt-2 text-sm text-gold-light">
            {dict.privacyPage.lastUpdated}
          </p>
        </div>
      </section>

      <section className="bg-cream py-14">
        <div className="mx-auto max-w-4xl space-y-6 rounded-3xl border border-maroon/12 bg-white p-6 shadow-card sm:p-10">
          <p className="text-base leading-relaxed text-ink-muted">
            {dict.privacyPage.intro}
          </p>

          <div>
            <h2 className="font-heading text-xl font-bold text-ink">
              {dict.privacyPage.analyticsHeading}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink-muted">
              {dict.privacyPage.analyticsBody}
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-ink">
              {dict.privacyPage.whatsappHeading}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink-muted">
              {dict.privacyPage.whatsappBody}
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-ink">
              {dict.privacyPage.contactHeading}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink-muted">
              {dict.privacyPage.contactBody}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
