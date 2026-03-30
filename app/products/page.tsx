import type { Metadata } from 'next';
import { getProducts, getCategories } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'All Products — My Tech Store',
  description: 'Browse our complete catalog of premium tech products.',
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-gray-900">
        <div className="container-main py-16 sm:py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-white">
              All Products
            </h1>
            <p className="mt-4 text-lg text-gray-300">
              Explore our full range of cutting-edge technology products.
            </p>
          </div>
        </div>
      </section>

      {/* Category Quick Links */}
      {categories.length > 0 && (
        <section className="bg-white border-b border-gray-100">
          <div className="container-main py-4">
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              <span className="text-sm font-medium text-gray-500 whitespace-nowrap">Filter:</span>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.slug}`}
                  className="inline-flex items-center px-4 py-1.5 bg-gray-100 hover:bg-brand-50 hover:text-brand-700 text-gray-700 text-sm font-medium rounded-full transition-colors whitespace-nowrap"
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Products Grid */}
      <section className="container-main py-12 sm:py-16">
        {products.length > 0 ? (
          <>
            <p className="text-gray-500 mb-8">
              Showing {products.length} product{products.length !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-2xl font-bold text-gray-900">No Products Yet</h2>
            <p className="mt-2 text-gray-500">
              Products will appear here once added to the Cosmic dashboard.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}