import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { productAPI } from '@/lib/api';
import { ProductSpecs } from '@/components/product/ProductSpecs';
import { PriceTable } from '@/components/product/PriceTable';
import { RatingBadge } from '@/components/product/RatingBadge';
import { formatPrice } from '@/utils/formatPrice';

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const response = await productAPI.getBySlug(params.slug);
    const product = response.data;
    return {
      title: `${product.name} - FindSound`,
      description: `Compare ${product.name} prices, specs and reviews`,
    };
  } catch {
    return { title: 'Product Not Found - FindSound' };
  }
}

export default async function ProductDetailPage({ params }: PageProps) {
  try {
    const response = await productAPI.getBySlug(params.slug);
    const product = response.data;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="relative h-96 bg-gray-100 rounded-xl">
            <Image
              src={product.image || '/images/placeholder.png'}
              alt={product.name}
              fill
              className="object-contain"
              priority
            />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm text-gray-500">{product.brand.name}</span>
              <span className="text-gray-300">|</span>
              <span className="text-sm text-gray-500 capitalize">{product.category.name}</span>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <RatingBadge rating={product.rating} showCount reviewCount={product.reviewCount} />
              <span className="text-gray-500">({product.reviewCount} reviews)</span>
            </div>

            <div className="text-3xl font-bold text-primary-600 mb-6">
              {formatPrice(product.price)}
            </div>

            {product.description && (
              <p className="text-gray-600 mb-6">{product.description}</p>
            )}

            {product.specs && <ProductSpecs specs={product.specs} />}
          </div>
        </div>

        {product.prices && product.prices.length > 0 && (
          <div className="mt-12">
            <PriceTable prices={product.prices} />
          </div>
        )}
      </div>
    );
  } catch {
    notFound();
  }
}
