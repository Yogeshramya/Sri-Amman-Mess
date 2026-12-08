import type { Metadata, Viewport } from 'next';
import { Noto_Sans_Tamil, Playfair_Display, Poppins } from 'next/font/google';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { MobileStickyBar } from '@/components/layout/MobileStickyBar';
import { GoogleAnalytics } from '@/components/seo/GoogleAnalytics';
import { JsonLd } from '@/components/seo/JsonLd';
import { getPublicBusinessConfig } from '@/lib/data-service';
import { getDictionary } from '@/lib/dictionary';
import {
  buildRestaurantJsonLd,
  buildWebSiteJsonLd,
  getSiteBaseUrl,
} from '@/lib/seo';
import { pickLocale } from '@/lib/utils';
import type { Locale } from '@/types';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ['tamil', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-tamil',
  display: 'swap',
});

export const revalidate = 60;

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ta' }];
}

export const viewport: Viewport = {
  themeColor: '#8B1E24',
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ta' ? 'ta' : 'en';
  const config = await getPublicBusinessConfig();
  const verification = config.analytics.googleSiteVerification.trim();

  return {
    metadataBase: new URL(getSiteBaseUrl(config)),
    title: {
      default: `${pickLocale(config.name, locale)} | ${pickLocale(
        config.tagline,
        locale
      )}`,
      template: `%s`,
    },
    description: pickLocale(config.description, locale),
    verification: verification ? { google: verification } : undefined,
    icons: {
      icon: '/favicon.ico',
      apple: '/logo.png',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (rawLocale !== 'en' && rawLocale !== 'ta') {
    notFound();
  }

  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const config = await getPublicBusinessConfig();

  return (
    <html
      lang={locale}
      className={`${playfair.variable} ${poppins.variable} ${notoTamil.variable}`}
    >
      <body
        className={`flex min-h-screen flex-col overflow-x-hidden bg-cream text-ink ${
          locale === 'ta' ? 'font-tamil' : 'font-body'
        }`}
      >
        <JsonLd data={buildWebSiteJsonLd(locale, config)} />
        <JsonLd data={buildRestaurantJsonLd(locale, config)} />
        <GoogleAnalytics />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-maroon focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          {locale === 'ta' ? 'முதன்மை உள்ளடக்கத்திற்குச் செல்லவும்' : 'Skip to content'}
        </a>

        <AnnouncementBar dict={dict} />
        <Header locale={locale} dict={dict} config={config} />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer locale={locale} dict={dict} config={config} />
        <MobileStickyBar locale={locale} dict={dict} config={config} />
      </body>
    </html>
  );
}
