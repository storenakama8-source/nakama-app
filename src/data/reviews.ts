/**
 * "Avis Clients": customer screenshots (WhatsApp / Instagram messages).
 *
 * Add one file per screenshot in public/images/reviews/ (WebP, ~600px wide),
 * then list it here. The section stays hidden while this list is empty.
 */
export interface ReviewShot {
  /** Path under /public, e.g. "/images/reviews/review-01.webp" */
  src: string;
  width: number;
  height: number;
}

export const REVIEWS: ReviewShot[] = [];
