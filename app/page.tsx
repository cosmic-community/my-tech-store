import Link from 'next/link';
import { getFeaturedProducts, getProducts, getCategories, getReviews } from '@/lib/cosmic';
import { getMetafieldValue } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import ReviewCard from '@/components/ReviewCard';

export default async function HomePage() {
  const [featuredProducts, allProducts, categories, reviews] = await Promise.all([
    getFeaturedProducts(),
    getProducts(),
    getCategories(),
    getReviews(),
  ]);

  const displayProducts = featuredProducts.length > 0 ? featuredProducts : allProducts.slice(0, 4);
  const latestReviews = reviews.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/90 via-gray-900 to-brand-950/90" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-brand-500 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-accent-500 rounded-full blur-3xl" />
        </div>
        <div className="relative container-main py-24 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-500/20 text-brand-300 text-sm font-medium rounded-full border border-brand-500/30 mb-6">
              <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
              Now Shipping Worldwide
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              The Future of Tech
              <span className="block bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
                Starts Here
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-300 max-w-2xl leading-relaxed">
              Explore our curated collection of premium technology products.
              From cutting-edge gadgets to essential accessories — everything
              you need to stay ahead.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="inline-flex items-center px-8 py-3.5 bg-brand-600 hover:bg-brand-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-brand-600/25 hover:shadow-brand-500/40 hover:-translate-y-0.5"
              >
                Shop Products
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-all duration-200 backdrop-blur-sm border border-white/20"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="container-main py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-600">{allProducts.length}+</div>
              <div className="text-sm text-gray-500 mt-1">Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-600">{categories.length}</div>
              <div className="text-sm text-gray-500 mt-1">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-600">{reviews.length}+</div>
              <div className="text-sm text-gray-500 mt-1">Reviews</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-600">24/7</div>
              <div className="text-sm text-gray-500 mt-1">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {displayProducts.length > 0 && (
        <section className="container-main py-16 sm:py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-sm font-semibold text-brand-600 uppercase tracking-wider">Curated Selection</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
                {featuredProducts.length > 0 ? 'Featured Products' : 'Our Products'}
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center text-brand-600 hover:text-brand-700 font-medium transition-colors"
            >
              View All
              <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/products"
              className="inline-flex items-center text-brand-600 hover:text-brand-700 font-medium"
            >
              View All Products →
            </Link>
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="bg-gray-100 py-16 sm:py-20">
          <div className="container-main">
            <div className="text-center mb-12">
              <span className="text-sm font-semibold text-brand-600 uppercase tracking-wider">Browse</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Shop by Category</h2>
              <p className="text-gray-500 mt-3 max-w-xl mx-auto">
                Find exactly what you need. Browse our product categories to discover the perfect tech for you.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {latestReviews.length > 0 && (
        <section className="container-main py-16 sm:py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-sm font-semibold text-brand-600 uppercase tracking-wider">What Customers Say</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Latest Reviews</h2>
            </div>
            <Link
              href="/reviews"
              className="hidden sm:inline-flex items-center text-brand-600 hover:text-brand-700 font-medium transition-colors"
            >
              All Reviews
              <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-brand-600 to-brand-800 py-16">
        <div className="container-main text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Ready to Upgrade Your Tech?
          </h2>
          <p className="mt-4 text-brand-100 text-lg max-w-2xl mx-auto">
            Browse our full catalog and find the perfect product for your needs. Free shipping on orders over $50.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-flex items-center px-8 py-3.5 bg-white text-brand-700 font-semibold rounded-xl hover:bg-brand-50 transition-all duration-200 shadow-lg hover:-translate-y-0.5"
          >
            Explore All Products
          </Link>
        </div>
      </section>
    </div>
  );
}