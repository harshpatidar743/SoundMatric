import { Metadata } from 'next';
import { productAPI } from '@/lib/api';
import { ProductCard } from '@/components/product/ProductCard';

interface PageProps {
  params: { brand: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return {
    title: `${params.brand} Products - FindSound`,
    description: `Compare ${params.brand} audio products`,
  };
}

export default async function BrandPage({ params, searchParams }: PageProps) {
  const page = typeof searchParams.page === 'string' ? parseInt(searchParams.page) : 1;

  try {
    const response = await productAPI.getAll({
      brand: params.brand,
      page,
    });

    const { products, pagination } = response.data;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 capitalize">{params.brand}</h1>
          <p className="text-gray-600 mt-2">Products from {params.brand}</p>
        </div>

        {products && products.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {pagination && pagination.totalPages > 1 && (
              <div className="mt-8 flex justify-center gap-2">
                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <a
                    key={pageNum}
                    href={`/brands/${params.brand}?page=${pageNum}`}
                    className={`px-4 py-2 rounded-lg ${pageNum === page ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                  >
                    {pageNum}
                  </a>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found for this brand</p>
          </div>
        )}
      </div>
    );
  } catch (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Failed to load products</p>
        </div>
      </div>
    );
  }
}
