'use client';

import { useState, useEffect } from 'react';
import { ProductCard } from '@/components/product/ProductCard';
import { PriceFilter } from '@/components/filters/PriceFilter';
import { BrandFilter } from '@/components/filters/BrandFilter';
import Link from 'next/link';

// Demo products for demonstration
const demoProducts = [
  {
    id: '1',
    name: 'Portronics Conch Theta L',
    slug: 'portronics-conch-theta-l',
    price: 499,
    rating: 4.2,
    reviewCount: 156,
    image: 'https://placehold.co/300x300?text=Portronics+Conch+Theta+L',
    brand: { name: 'Portronics', slug: 'portronics' },
    category: { name: 'Earphones', slug: 'earphones' },
    specs: {
      driverSize: '14.2 mm',
      connectivity: 'Wired',
      color: 'White',
    },
  }
];

export default function EarphonesPage() {
  const [products, setProducts] = useState(demoProducts);
  const [loading, setLoading] = useState(false);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  const brands = [
    { id: '1', name: 'Portronics', slug: 'portronics' }
  ];

  const filteredProducts = products.filter((product) => {
    if (product.price < minPrice || product.price > maxPrice) return false;
    if (selectedBrand && product.brand.slug !== selectedBrand) return false;
    return true;
  });

  const handlePriceChange = (min: number, max: number) => {
    setMinPrice(min);
    setMaxPrice(max);
  };

  const handleBrandChange = (brandId: string | null) => {
    setSelectedBrand(brandId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Earphones</h1>
        <p className="text-gray-600 mt-2">Compare the best wired and wireless earphones</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-64 space-y-6">
          <PriceFilter
            minPrice={minPrice}
            maxPrice={maxPrice}
            onChange={handlePriceChange}
          />
          <BrandFilter
            brands={brands}
            selectedBrand={selectedBrand}
            onChange={handleBrandChange}
          />
        </aside>

        <div className="flex-1">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading...</p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Link key={product.id} href={`/earphones/${product.slug}`}>
                    <ProductCard product={product} />
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No earphones found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
