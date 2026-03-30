import Link from 'next/link';
import { getMetafieldValue } from '@/lib/cosmic';
import type { CategoryObject } from '@/types';

interface CategoryCardProps {
  category: CategoryObject;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const description = getMetafieldValue(category.metadata?.description);
  const image = category.metadata?.image;

  return (
    <Link href={`/categories/${category.slug}`} className="group block">
      <article className="relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-brand-200">
        {/* Image */}
        <div className="relative aspect-video bg-gray-100 overflow-hidden">
          {image ? (
            <img
              src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={category.title}
              width={400}
              height={225}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-100 to-brand-200">
              <span className="text-5xl">🏷️</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-4 left-5">
            <h3 className="text-xl font-bold text-white drop-shadow-sm">
              {category.title}
            </h3>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {description ? (
            <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
              {description}
            </p>
          ) : (
            <p className="text-sm text-gray-400 italic">
              Explore {category.title} products
            </p>
          )}
          <div className="mt-3 flex items-center text-brand-600 text-sm font-medium group-hover:text-brand-700 transition-colors">
            Browse Category
            <svg
              className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>
      </article>
    </Link>
  );
}