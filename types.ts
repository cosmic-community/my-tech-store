export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CategoryObject extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
    image?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface ProductObject extends CosmicObject {
  type: 'products';
  metadata: {
    description?: string;
    price?: number;
    sale_price?: number;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    gallery?: Array<{
      url: string;
      imgix_url: string;
    }>;
    category?: CategoryObject;
    inventory_status?: string;
    sku?: string;
    featured?: boolean;
  };
}

export interface ReviewObject extends CosmicObject {
  type: 'reviews';
  metadata: {
    product?: ProductObject;
    reviewer_name?: string;
    rating?: number;
    review_text?: string;
    verified_purchase?: boolean;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}