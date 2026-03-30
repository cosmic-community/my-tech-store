// app/products/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductBySlug, getReviewsByProduct, getMetafieldValue } from '@/lib/cosmic';
import ReviewCard from '@/components/ReviewCard';
import StarRating from '@/components/StarRating';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: 'Product Not Found — My Tech Store' };
  }

  return {
    title: `${product.title} — My Tech Store`,
    description: getMetafieldValue(product.metadata?.description) || `Shop ${product.title} at My Tech Store.`,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const reviews = await getReviewsByProduct(product.id);

  const price = product.metadata?.price;
  const salePrice = product.metadata?.sale_price;
  const hasSale = salePrice && price && salePrice < price;
  const featuredImage = product.metadata?.featured_image;
  const gallery = product.metadata?.gallery;
  const category = product.metadata?.category;
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status);
  const sku = getMetafieldValue(product.metadata?.sku);
  const description = getMetafieldValue(product.metadata?.description);

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + (r.metadata?.rating ?? 0), 0) / reviews.length
      : 0;

  const isInStock =
    inventoryStatus?.toLowerCase() === 'in stock' ||
    inventoryStatus?.toLowerCase() === 'in_stock' ||
    inventoryStatus?.toLowerCase() === 'available';

  return (
    <div>
      {/* Breadcrumbs */}
      <section className="bg-white border-b border-gray-100">
        <div className="container-main py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-brand-600 transition-colors">
              Home
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/products" className="hover:text-brand-600 transition-colors">
              Products
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-900 font-medium truncate">{product.title}</span>
          </nav>
        </div>
      </section>

      {/* Product Detail */}
      <section className="container-main py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Image Section */}
          <div>
            {featuredImage ? (
              <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-square">
                <img
                  src={`${featuredImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                  alt={product.title}
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="bg-gray-100 rounded-2xl aspect-square flex items-center justify-center">
                <span className="text-8xl">📦</span>
              </div>
            )}

            {/* Gallery Thumbnails */}
            {gallery && gallery.length > 0 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {gallery.slice(0, 4).map((img, index) => (
                  <div
                    key={index}
                    className="bg-gray-100 rounded-lg overflow-hidden aspect-square"
                  >
                    <img
                      src={`${img.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                      alt={`${product.title} - Image ${index + 1}`}
                      width={150}
                      height={150}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            {category && (
              <Link
                href={`/categories/${category.slug}`}
                className="inline-flex items-center px-3 py-1 bg-brand-50 text-brand-700 text-sm font-medium rounded-full hover:bg-brand-100 transition-colors"
              >
                {category.title}
              </Link>
            )}

            <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900">
              {product.title}
            </h1>

            {/* Rating */}
            {reviews.length > 0 && (
              <div className="mt-3 flex items-center gap-3">
                <StarRating rating={Math.round(averageRating)} />
                <span className="text-sm text-gray-500">
                  {averageRating.toFixed(1)} ({reviews.length} review{reviews.length !== 1 ? 's' : ''})
                </span>
              </div>
            )}

            {/* Price */}
            <div className="mt-6 flex items-baseline gap-3">
              {hasSale ? (
                <>
                  <span className="text-3xl font-bold text-red-600">${salePrice.toFixed(2)}</span>
                  <span className="text-xl text-gray-400 line-through">${price.toFixed(2)}</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 bg-red-100 text-red-700 text-sm font-semibold rounded-full">
                    Save ${(price - salePrice).toFixed(2)}
                  </span>
                </>
              ) : price ? (
                <span className="text-3xl font-bold text-gray-900">${price.toFixed(2)}</span>
              ) : (
                <span className="text-xl text-gray-500">Price not available</span>
              )}
            </div>

            {/* Inventory Status */}
            {inventoryStatus && (
              <div className="mt-4">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 text-sm font-medium rounded-full ${
                    isInStock
                      ? 'bg-green-50 text-green-700'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isInStock ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  />
                  {inventoryStatus}
                </span>
              </div>
            )}

            {/* SKU */}
            {sku && (
              <p className="mt-3 text-sm text-gray-400">SKU: {sku}</p>
            )}

            {/* Description */}
            {description && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">{description}</p>
              </div>
            )}

            {/* Features */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-700">Free Shipping</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-700">1 Year Warranty</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-700">Easy Returns</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-700">24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="bg-gray-50 py-14 sm:py-16">
        <div className="container-main">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
            Customer Reviews
            {reviews.length > 0 && (
              <span className="ml-2 text-lg font-normal text-gray-500">
                ({reviews.length})
              </span>
            )}
          </h2>
          {reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} showProduct={false} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl">
              <div className="text-5xl mb-3">💬</div>
              <h3 className="text-lg font-semibold text-gray-900">No reviews yet</h3>
              <p className="text-gray-500 mt-1">Be the first to review this product!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}