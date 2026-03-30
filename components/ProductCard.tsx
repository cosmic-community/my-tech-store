import Link from 'next/link';
import { getMetafieldValue } from '@/lib/cosmic';
import type { ProductObject } from '@/types';
import StarRating from '@/components/StarRating';

interface ProductCardProps {
  product: ProductObject;
}

export default function ProductCard({ product }: ProductCardProps) {
  const price = product.metadata?.price;
  const salePrice = product.metadata?.sale_price;
  const hasSale = salePrice && price && salePrice < price;
  const featuredImage = product.metadata?.featured_image;
  const category = product.metadata?.category;
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status);

  const isInStock =
    inventoryStatus?.toLowerCase() === 'in stock' ||
    inventoryStatus?.toLowerCase() === 'in_stock' ||
    inventoryStatus?.toLowerCase() === 'available';

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-brand-200">
        {/* Image */}
        <div className="relative aspect-square bg-gray-100 overflow-hidden">
          {featuredImage ? (
            <img
              src={`${featuredImage.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
              alt={product.title}
              width={300}
              height={300}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-6xl">📦</span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {hasSale && (
              <span className="px-2.5 py-1 bg-red-500 text-white text-xs font-bold rounded-lg shadow-sm">
                SALE
              </span>
            )}
            {product.metadata?.featured && (
              <span className="px-2.5 py-1 bg-brand-600 text-white text-xs font-bold rounded-lg shadow-sm">
                FEATURED
              </span>
            )}
          </div>

          {/* Inventory Status */}
          {inventoryStatus && !isInStock && (
            <div className="absolute top-3 right-3">
              <span className="px-2.5 py-1 bg-gray-900/80 text-white text-xs font-medium rounded-lg backdrop-blur-sm">
                {inventoryStatus}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          {category && (
            <span className="text-xs font-medium text-brand-600 uppercase tracking-wider">
              {category.title}
            </span>
          )}

          <h3 className="mt-1.5 text-base font-semibold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-2">
            {product.title}
          </h3>

          {/* Price */}
          <div className="mt-3 flex items-baseline gap-2">
            {hasSale ? (
              <>
                <span className="text-lg font-bold text-red-600">
                  ${salePrice.toFixed(2)}
                </span>
                <span className="text-sm text-gray-400 line-through">
                  ${price.toFixed(2)}
                </span>
              </>
            ) : price ? (
              <span className="text-lg font-bold text-gray-900">
                ${price.toFixed(2)}
              </span>
            ) : (
              <span className="text-sm text-gray-500">Price TBD</span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}