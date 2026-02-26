'use client';

import { useState, useEffect } from 'react';
import { productAPI } from '@/lib/api';
import { ProductCard } from '@/components/product/ProductCard';
import { PriceFilter } from '@/components/filters/PriceFilter';
import { BrandFilter } from '@/components/filters/BrandFilter';
import { useSearchParams, useRouter } from 'next/navigation';

export default function SearchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const query = searchParams.get('q') || '';
  const page = parseInt(searchParams.get('page') || '1');
  const brandId = searchParams.get('brand') || undefined;
  const minPrice = searchParams.get('minPrice') ? parseInt(searchParams.get('minPrice')!) : undefined;
  const maxPrice = searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')!) : undefined;

  const [products, setProducts] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState<any>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await productAPI.getAll({
          search: query,
          page,
          brandId,
          minPrice,
          maxPrice,
        });
        setProducts(response.data.products || []);
        setBrands(response.data.brands || []);
        setPagination(response.data.pagination);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [query, page, brandId, minPrice, maxPrice]);

  const handlePriceChange = (min: number, max: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (min > 0) params.set('minPrice', min.toString());
    else params.delete('minPrice');
    if (max < 50000) params.set('maxPrice', max.toString());
    else params.delete('maxPrice');
    params.set('page', '1');
    router.push(`/search?${params.toString()}`);
  };

  const handleBrandChange = (newBrandId: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (newBrandId) params.set('brand', newBrandId);
    else params.delete('brand');
    params.set('page', '1');
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Search Results</h1>
        {query && (
          <p className="text-gray-600 mt-2">Showing results for "{query}"</p>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-64 space-y-6">
          <PriceFilter
            minPrice={minPrice || 0}
            maxPrice={maxPrice || 50000}
            onChange={handlePriceChange}
          />
          {brands && brands.length > 0 && (
            <BrandFilter
              brands={brands}
              selectedBrand={brandId || null}
              onChange={handleBrandChange}
            />
          )}
        </aside>

        <div className="flex-1">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading...</p>
            </div>
          ) : products && products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product: any) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              {pagination && pagination.totalPages > 1 && (
                <div className="mt-8 flex justify-center gap-2">
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => {
                        const params = new URLSearchParams(searchParams.toString());
                        params.set('page', pageNum.toString());
                        router.push(`/search?${params.toString()}`);
                      }}
                      className={`px-4 py-2 rounded-lg ${
                        pageNum === page
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No products found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
