import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Coffee,
  Fish,
  MapPin,
  Sparkles,
  Utensils,
  UtensilsCrossed,
} from 'lucide-react';
import {
  CallButton,
  DirectionsButton,
} from '@/components/common/ActionButtons';
import { FaqAccordion } from '@/components/common/FaqAccordion';
import { FoodTypeBadge } from '@/components/common/FoodBadge';
import { KolamDivider } from '@/components/common/KolamDivider';
import { MotionFadeIn } from '@/components/common/MotionWrapper';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { HeroSection } from '@/components/home/HeroSection';
import { LocationHoursSection } from '@/components/home/LocationHoursSection';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { MenuItemCard } from '@/components/menu/MenuItemCard';
import { getFaqItems } from '@/data/faq';
import {
  getPublicBusinessConfig,
  getPublicCategories,
  getPublicGalleryItems,
  getPublicMenuItems,
  getPublicSeoOverride,
} from '@/lib/data-service';
import { getDictionary } from '@/lib/dictionary';
import { resolveMediaUrl } from '@/lib/media';
import { buildPageMetadata } from '@/lib/seo';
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
    getPublicSeoOverride('home'),
  ]);
  const loc = getLocationLabel(locale, config);

  const defaultTitle =
    locale === 'ta'
      ? `${config.name.ta} | ${config.tagline.ta}`
      : loc
        ? `${config.name.en} | Traditional South Indian Restaurant in ${loc}`
        : `${config.name.en} | Authentic South Indian Restaurant`;

  const title = seoOverride?.title[locale]?.trim() || defaultTitle;
  const description =
    seoOverride?.description[locale]?.trim() ||
    pickLocale(config.description, locale);

  return buildPageMetadata({
    locale,
    path: '',
    title,
    description,
    image: seoOverride?.ogImage || undefined,
    keywords: seoOverride?.keywords[locale] || undefined,
    config,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ta' ? 'ta' : 'en';
  const dict = getDictionary(locale);

  const [config, menuItems, foodCategories, galleryItems] = await Promise.all([
    getPublicBusinessConfig(),
    getPublicMenuItems(),
    getPublicCategories(),
    getPublicGalleryItems(),
  ]);

  const breakfastItems = menuItems
    .filter((item) => item.category === 'breakfast')
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const vegMealMain = menuItems.find((item) => item.category === 'veg-meals');
  const vegSides = menuItems.filter(
    (item) => item.category === 'side-dishes' && item.foodType === 'veg'
  );

  const nonVegMealMain = menuItems.find(
    (item) => item.category === 'non-veg-meals'
  );
  const nonVegSides = menuItems.filter(
    (item) => item.category === 'side-dishes' && item.foodType === 'non-veg'
  );

  const whyIcons = [Sparkles, UtensilsCrossed, Coffee, Utensils, Fish, MapPin];
  const faqItems = getFaqItems(config);

  return (
    <>
      <HeroSection locale={locale} dict={dict} config={config} />

      <section className="bg-banana-leaf-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-maroon">
              {dict.categories.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
              {dict.categories.heading}
            </h2>
            <KolamDivider />
            <p className="mt-2 text-base text-ink-muted">
              {dict.categories.subheading}
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {foodCategories.map((cat, idx) => (
              <MotionFadeIn key={cat.id} delay={idx * 0.05} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-maroon/12 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-dark">
                    <Image
                      src={resolveMediaUrl(cat.image)}
                      alt={pickLocale(cat.imageAlt, locale)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-xl font-bold text-ink">
                      {pickLocale(cat.title, locale)}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                      {pickLocale(cat.description, locale)}
                    </p>
                    <Link
                      href={`/${locale}${cat.href}`}
                      className="mt-4 inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-maroon transition-colors hover:text-maroon-dark"
                    >
                      <span>{dict.categories.exploreMenu}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </MotionFadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
                {dict.breakfastSection.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
                {dict.breakfastSection.heading}
              </h2>
              <p className="mt-2 max-w-2xl text-base text-ink-muted">
                {dict.breakfastSection.subheading}
              </p>
            </div>
            <Link
              href={`/${locale}/breakfast`}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-maroon/25 bg-cream px-5 py-2.5 text-sm font-semibold text-maroon transition-colors hover:bg-cream-dark"
            >
              <span>{dict.breakfastSection.viewAll}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {breakfastItems.map((item) => (
              <MenuItemCard key={item.id} item={item} locale={locale} dict={dict} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-maroon">
              {dict.lunchSection.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
              {dict.lunchSection.heading}
            </h2>
            <KolamDivider />
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {vegMealMain && (
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-leaf/20 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark">
                  <Image
                    src={resolveMediaUrl(vegMealMain.image)}
                    alt={pickLocale(vegMealMain.imageAlt, locale)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4">
                    <FoodTypeBadge
                      foodType="veg"
                      label={dict.common.veg}
                      className="border-white/40 bg-white/95 shadow-sm"
                    />
                  </div>
                  <span className="absolute right-4 top-4 rounded-full bg-leaf px-3 py-1 text-xs font-semibold text-white shadow-sm">
                    {vegMealMain.isAvailable
                      ? dict.common.available
                      : dict.common.unavailable}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-leaf-dark">
                        {dict.lunchSection.vegHeading}
                      </h3>
                      <p className="mt-0.5 font-tamil text-sm font-medium text-ink-muted">
                        {locale === 'en' ? vegMealMain.name.ta : vegMealMain.name.en}
                      </p>
                    </div>
                    {formatInrPrice(vegMealMain.price) !== null && (
                      <span className="font-heading text-xl font-bold text-maroon">
                        {formatInrPrice(vegMealMain.price)}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {pickLocale(vegMealMain.description, locale)}
                  </p>

                  {vegSides.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {vegSides.map((side) => (
                        <span
                          key={side.id}
                          className="rounded-full border border-leaf/20 bg-leaf/5 px-3 py-1 text-xs font-medium text-leaf-dark"
                        >
                          {pickLocale(side.name, locale)}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 border-t border-leaf/15 pt-5">
                    <Link
                      href={`/${locale}/veg-meals`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-leaf px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-leaf-dark"
                    >
                      <span>{dict.lunchSection.vegExplore}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {nonVegMealMain && (
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-maroon/20 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark">
                  <Image
                    src={resolveMediaUrl(nonVegMealMain.image)}
                    alt={pickLocale(nonVegMealMain.imageAlt, locale)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4">
                    <FoodTypeBadge
                      foodType="non-veg"
                      label={dict.common.nonVeg}
                      className="border-white/40 bg-white/95 shadow-sm"
                    />
                  </div>
                  <span className="absolute right-4 top-4 rounded-full bg-leaf px-3 py-1 text-xs font-semibold text-white shadow-sm">
                    {nonVegMealMain.isAvailable
                      ? dict.common.available
                      : dict.common.unavailable}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-maroon-dark">
                        {dict.lunchSection.nonVegHeading}
                      </h3>
                      <p className="mt-0.5 font-tamil text-sm font-medium text-ink-muted">
                        {locale === 'en'
                          ? nonVegMealMain.name.ta
                          : nonVegMealMain.name.en}
                      </p>
                    </div>
                    {formatInrPrice(nonVegMealMain.price) !== null && (
                      <span className="font-heading text-xl font-bold text-maroon">
                        {formatInrPrice(nonVegMealMain.price)}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {pickLocale(nonVegMealMain.description, locale)}
                  </p>

                  {nonVegSides.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {nonVegSides.map((side) => (
                        <span
                          key={side.id}
                          className="rounded-full border border-maroon/20 bg-maroon/5 px-3 py-1 text-xs font-medium text-maroon-dark"
                        >
                          {pickLocale(side.name, locale)}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 border-t border-maroon/15 pt-5">
                    <Link
                      href={`/${locale}/non-veg-meals`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-maroon px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
                    >
                      <span>{dict.lunchSection.nonVegExplore}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-16 text-cream sm:py-24">
        <div className="bg-kolam-dots pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-2 border-gold/50 shadow-2xl">
              <Image
                src={resolveMediaUrl('/images/fish-fry/signature-fish-fry.jpg')}
                alt={
                  locale === 'ta'
                    ? 'ஸ்ரீ அம்மன் மெஸ்ஸின் ஸ்பெஷல் தென்னிந்திய மீன் வறுவல்'
                    : 'Our Signature South Indian Fish Fry at Sri Amman Mess'
                }
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-maroon-dark/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-light">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              {dict.fishFrySection.eyebrow}
            </span>

            <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              {dict.fishFrySection.heading}
            </h2>

            <p className="mt-2 font-tamil text-lg font-medium text-gold-light">
              {locale === 'en' ? 'எங்கள் ஸ்பெஷல் மீன் வறுவல்' : 'Our Signature Fish Fry'}
            </p>

            <p className="mt-4 text-base leading-relaxed text-cream/85 sm:text-lg">
              {dict.fishFrySection.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={`/${locale}/fish-fry`}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-ink shadow-sm transition-colors hover:bg-gold-light"
              >
                <span>{dict.fishFrySection.viewMenuCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>

              <DirectionsButton
                label={dict.fishFrySection.directionsCta}
                locale={locale}
                config={config}
                placement="fish_fry_section"
                variant="outline"
                surface="dark"
                unavailableTitle={dict.common.unavailableContact}
              />

              <CallButton
                label={dict.fishFrySection.callCta}
                locale={locale}
                config={config}
                placement="fish_fry_section"
                variant="leaf"
                surface="dark"
                unavailableTitle={dict.common.unavailableContact}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-maroon">
              {dict.whyChoose.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
              {dict.whyChoose.heading}
            </h2>
            <KolamDivider />
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dict.whyChoose.items.map((item, idx) => {
              const Icon = whyIcons[idx % whyIcons.length];
              return (
                <MotionFadeIn key={item.title} delay={idx * 0.04} className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-maroon/12 bg-cream/60 p-6 shadow-sm transition-shadow hover:shadow-card">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-maroon text-gold-light shadow-sm">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </MotionFadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-banana-leaf-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
              {dict.gallerySection.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
              {dict.gallerySection.heading}
            </h2>
            <KolamDivider />
            <p className="mt-2 text-base text-ink-muted">
              {dict.gallerySection.subheading}
            </p>
          </div>

          <div className="mt-10">
            <GalleryGrid
              items={galleryItems}
              locale={locale}
              dict={dict}
              showFilters={false}
              maxItems={6}
            />
          </div>

          <div className="mt-8 text-center">
            <Link
              href={`/${locale}/gallery`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-maroon/25 bg-white px-6 py-2.5 text-sm font-semibold text-maroon shadow-sm transition-colors hover:bg-cream-dark"
            >
              <span>{dict.gallerySection.viewAll}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ReviewsSection locale={locale} dict={dict} config={config} />

      <LocationHoursSection locale={locale} dict={dict} config={config} />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-maroon">
              {dict.faqSection.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
              {dict.faqSection.heading}
            </h2>
            <KolamDivider />
          </div>

          <div className="mt-10">
            <FaqAccordion items={faqItems} locale={locale} />
          </div>
        </div>
      </section>

      <FinalCtaSection locale={locale} dict={dict} config={config} />
    </>
  );
}
