import Link from 'next/link';
import { getMetafieldValue } from '@/lib/cosmic';
import type { ReviewObject } from '@/types';
import StarRating from '@/components/StarRating';

interface ReviewCardProps {
  review: ReviewObject;
  showProduct?: boolean;
}

export default function ReviewCard({ review, showProduct = true }: ReviewCardProps) {
  const reviewerName = getMetafieldValue(review.metadata?.reviewer_name) || 'Anonymous';
  const reviewText = getMetafieldValue(review.metadata?.review_text);
  const rating = review.metadata?.rating ?? 0;
  const verifiedPurchase = review.metadata?.verified_purchase;
  const product = review.metadata?.product;

  return (
    <article className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
      {/* Rating */}
      <div className="flex items-center gap-3 mb-3">
        <StarRating rating={rating} />
        {verifiedPurchase && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-700 text-xs font-medium rounded-full">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Verified
          </span>
        )}
      </div>

      {/* Review Text */}
      {reviewText && (
        <p className="text-gray-700 text-sm leading-relaxed line-clamp-4 mb-4">
          &ldquo;{reviewText}&rdquo;
        </p>
      )}

      {/* Reviewer & Product */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-50">
        <div>
          <p className="text-sm font-semibold text-gray-900">{reviewerName}</p>
          {showProduct && product && (
            <Link
              href={`/products/${product.slug}`}
              className="text-xs text-brand-600 hover:text-brand-700 font-medium transition-colors"
            >
              {product.title}
            </Link>
          )}
        </div>
        <div className="w-9 h-9 bg-brand-100 rounded-full flex items-center justify-center">
          <span className="text-brand-700 text-sm font-bold">
            {reviewerName.charAt(0).toUpperCase()}
          </span>
        </div>
      </div>
    </article>
  );
}