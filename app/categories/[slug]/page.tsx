// app/categories/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategoryBySlug, getProductsByCategory, getMetafieldValue } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    return { title: 'Category Not Found — My Tech Store' };
  }

  return {
    title: `${category.title} — My Tech Store`,
    description: getMetafieldValue(category.metadata?.description) || `Browse ${category.title} products at My Tech Store.`,
  };
}

export default async function CategoryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = await getProductsByCategory(category.id);
  const description = getMetafieldValue(category.metadata?.description);
  const categoryImage = category.metadata?.image;

  return (
    <div>
      {/* Category Header */}
      <section className="relative bg-gray-900 overflow-hidden">
        {categoryImage && (
          <div className="absolute inset-0">
            <img
              src={`${categoryImage.imgix_url}?w=1920&h=600&fit=crop&auto=format,compress`}
              alt={category.title}
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-gray-900/60" />
          </div>
        )}
        <div className="relative container-main py-16 sm:py-20">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/categories" className="hover:text-white transition-colors">
              Categories
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-white">{category.title}</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            {category.title}
          </h1>
          {description && (
            <p className="mt-4 text-lg text-gray-300 max-w-2xl">{description}</p>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="container-main py-12 sm:py-16">
        {products.length > 0 ? (
          <>
            <p className="text-gray-500 mb-8">
              {products.length} product{products.length !== 1 ? 's' : ''} in {category.title}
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
            <h2 className="text-2xl font-bold text-gray-900">No Products in This Category</h2>
            <p className="mt-2 text-gray-500 mb-6">
              Check back soon or browse other categories.
            </p>
            <Link
              href="/categories"
              className="inline-flex items-center px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white font-semibold rounded-xl transition-colors"
            >
              Browse Categories
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}