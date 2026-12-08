import type { CustomerReview } from '@/types';

/**
 * Only genuine, owner-verified customer reviews may be placed here.
 * When empty (or none have isVerified: true), testimonial cards are hidden
 * and only the Google Reviews link (when configured) is shown.
 */
export const customerReviews: CustomerReview[] = [];

export function getVerifiedReviews(): CustomerReview[] {
  return customerReviews.filter((review) => review.isVerified);
}
