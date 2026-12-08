import { ExternalLink, Star } from 'lucide-react';
import { GoogleReviewsButton } from '@/components/common/ActionButtons';
import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
} from '@/config/business';
import { getVerifiedReviews } from '@/data/reviews';
import type { Dictionary } from '@/lib/dictionary';
import {
  getGoogleProfileTarget,
  hasGoogleReviewUrl,
  pickLocale,
} from '@/lib/utils';
import type { Locale } from '@/types';

interface ReviewsSectionProps {
  locale: Locale;
  dict: Dictionary;
  config?: BusinessConfig;
}

export function ReviewsSection({
  locale,
  dict,
  config = defaultBusinessConfig,
}: ReviewsSectionProps) {
  const verifiedReviews = getVerifiedReviews();
  const hasReviewsProfile = hasGoogleReviewUrl(config);
  const readTarget = getGoogleProfileTarget(config);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-maroon">
            {dict.reviewsSection.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
            {dict.reviewsSection.heading}
          </h2>
        </div>

        {verifiedReviews.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {verifiedReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-maroon/12 bg-white p-6 shadow-card"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-gold-dark"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating ? 'fill-gold text-gold' : 'text-ink/20'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                    “{pickLocale(review.content, locale)}”
                  </p>
                </div>
                <div className="mt-5 border-t border-maroon/10 pt-3 text-xs text-ink-muted">
                  <p className="font-semibold text-ink">{review.customerName}</p>
                  {(review.source || review.date) && (
                    <p className="mt-0.5">
                      {[review.source, review.date].filter(Boolean).join(' • ')}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-8 max-w-2xl rounded-3xl border border-gold/40 bg-cream/60 p-8 text-center shadow-card">
            <p className="text-base leading-relaxed text-ink-muted">
              {hasReviewsProfile
                ? dict.reviewsSection.noReviewsMessage
                : dict.reviewsSection.pendingProfile}
            </p>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {readTarget ? (
            <a
              href={readTarget}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-maroon/25 bg-white px-6 py-2.5 text-sm font-semibold text-maroon transition-colors hover:bg-cream-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
            >
              <span>{dict.reviewsSection.readReviews}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title={dict.common.unavailableContact}
              className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2 rounded-full border border-ink/15 bg-ink/5 px-6 py-2.5 text-sm font-semibold text-ink/55"
            >
              <span>{dict.reviewsSection.readReviews}</span>
            </button>
          )}

          <GoogleReviewsButton
            label={dict.reviewsSection.writeReview}
            locale={locale}
            config={config}
            placement="reviews_section"
            variant="primary"
            unavailableTitle={dict.common.unavailableContact}
          />
        </div>
      </div>
    </section>
  );
}
