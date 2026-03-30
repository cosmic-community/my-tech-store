import type { Metadata } from 'next';
import { getCategories } from '@/lib/cosmic';
import CategoryCard from '@/components/CategoryCard';

export const metadata: Metadata = {
  title: 'Categories — My Tech Store',
  description: 'Browse all product categories at My Tech Store.',
};

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div>
      {/* Page Header */}
      <section className="bg-gray-900">
        <div className="container-main py-16 sm:py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-white">
              Categories
            </h1>
            <p className="mt-4 text-lg text-gray-300">
              Browse our product categories and find the perfect tech for you.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container-main py-12 sm:py-16">
        {categories.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🏷️</div>
            <h2 className="text-2xl font-bold text-gray-900">No Categories Yet</h2>
            <p className="mt-2 text-gray-500">
              Categories will appear here once added to the Cosmic dashboard.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}