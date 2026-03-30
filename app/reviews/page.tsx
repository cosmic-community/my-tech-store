import type { Metadata } from 'next';
import { getReviews } from '@/lib/cosmic';
import ReviewCard from '@/components/ReviewCard';

export const metadata: Metadata = {
  title: 'Customer Reviews — My Tech Store',
  description: 'Read verified customer reviews at My Tech Store.',
};

export default async function ReviewsPage() {
  const reviews = await getReviews();

  return (
    <div>
      {/* Page Header */}
      <section className="bg-gray-900">
        <div className="container-main py-16 sm:py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-white">
              Customer Reviews
            </h1>
            <p className="mt-4 text-lg text-gray-300">
              See what our customers are saying about their purchases.
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="container-main py-12 sm:py-16">
        {reviews.length > 0 ? (
          <>
            <p className="text-gray-500 mb-8">
              {reviews.length} review{reviews.length !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} showProduct />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">⭐</div>
            <h2 className="text-2xl font-bold text-gray-900">No Reviews Yet</h2>
            <p className="mt-2 text-gray-500">
              Customer reviews will appear here once submitted.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}