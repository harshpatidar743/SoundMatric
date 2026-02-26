'use client';

import { useEffect, useState } from 'react';
import { useProductStore } from '@/store/productStore';
import { CompareTable } from '@/components/compare/CompareTable';
import { Button } from '@/components/ui/Button';

export default function ComparePage() {
  const { compareProducts, removeFromCompare, clearCompare } = useProductStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const handleRemove = (productId: string) => {
    removeFromCompare(productId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Compare Products</h1>
          <p className="text-gray-600 mt-2">Compare up to 3 products side by side</p>
        </div>
        {compareProducts.length > 0 && (
          <Button variant="outline" onClick={clearCompare}>
            Clear All
          </Button>
        )}
      </div>

      {compareProducts.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-xl">
          <p className="text-gray-500 text-lg">No products to compare</p>
          <p className="text-gray-400 mt-2">Add products from the category pages</p>
        </div>
      ) : (
        <CompareTable products={compareProducts} onRemove={handleRemove} />
      )}
    </div>
  );
}
