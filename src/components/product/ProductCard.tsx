import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types/product';
import { formatPrice } from '@/utils/formatPrice';
import { getProductImage } from '@/lib/constants';
import { RatingBadge } from './RatingBadge';

interface ProductCardProps {
  product: Product;
  onAddToCompare?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCompare }) => {
  const productImage = getProductImage(product.image);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link href={`/${product.category.slug}/${product.slug}`}>
        <div className="relative h-48 w-full bg-gray-100">
          <Image
            src={productImage}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-500">{product.brand.name}</span>
          <RatingBadge rating={product.rating} />
        </div>
        
        <Link href={`/${product.category.slug}/${product.slug}`}>
          <h3 className="text-lg font-semibold text-gray-800 hover:text-primary-600 transition-colors mb-2 line-clamp-2">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between mb-4">
          <span className="text-xl font-bold text-primary-600">
            {formatPrice(product.price)}
          </span>
        </div>
        
        <div className="flex gap-2">
          <Link
            href={`/${product.category.slug}/${product.slug}`}
            className="flex-1 px-4 py-2 bg-primary-600 text-white text-center rounded-lg hover:bg-primary-700 transition-colors"
          >
            View Details
          </Link>
          {onAddToCompare && (
            <button
              onClick={() => onAddToCompare(product)}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Compare
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
