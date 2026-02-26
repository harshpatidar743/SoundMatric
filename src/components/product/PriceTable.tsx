import React from 'react';
import { ProductPrice } from '@/types/product';
import { formatPrice } from '@/utils/formatPrice';

interface PriceTableProps {
  prices: ProductPrice[];
}

export const PriceTable: React.FC<PriceTableProps> = ({ prices }) => {
  if (!prices || prices.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Compare Prices</h2>
      <div className="space-y-3">
        {prices.map((price) => (
          <div key={price.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
            <span className="text-gray-600 font-medium">{price.platform}</span>
            <div className="text-right">
              <span className="text-xl font-bold text-primary-600">{formatPrice(price.price)}</span>
              {price.affiliateLink && (
                <a
                  href={price.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-3 px-3 py-1 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition"
                >
                  View Deal
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
