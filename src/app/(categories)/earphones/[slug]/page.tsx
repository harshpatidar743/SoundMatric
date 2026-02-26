'use client';

import Link from 'next/link';
import { ProductSpecs } from '@/components/product/ProductSpecs';
import { PriceTable } from '@/components/product/PriceTable';
import { RatingBadge } from '@/components/product/RatingBadge';
import { formatPrice } from '@/utils/formatPrice';

interface ProductPageProps {
  params: { slug: string };
}

// Demo product data with all specifications
const demoProducts: Record<string, any> = {
  'portronics-conch-theta-l': {
    id: '1',
    name: 'Portronics Conch Theta L',
    slug: 'portronics-conch-theta-l',
    description: 'Premium wired earphones with high-quality sound and built-in microphone. Features 14.2mm dynamic driver for enhanced bass and clear vocals.',
    price: 499,
    rating: 4.2,
    reviewCount: 156,
    image: 'https://placehold.co/400x400?text=Portronics+Conch+Theta+L',
    brand: { name: 'Portronics', slug: 'portronics' },
    category: { name: 'Earphones', slug: 'earphones' },
    launchDate: '2025-07-21',
    specs: {
      // General
      model: 'Conch Theta L',
      title: 'Portronics Conch Theta L',
      warranty: '3 Months',
      boxContents: 'Earphone, User Manual, Warranty Card',
      
      // Design
      type: 'Wired',
      design: 'In ear',
      openOrClosedBack: 'Closed Back',
      fit: 'In the Ear',
      
      // Performance
      driverType: 'Dynamic Driver',
      
      // Physical Design
      cableLength: '1.2 Meter',
      foldableDesign: true,
      colours: 'White',
      driverSize: '14.2 mm',
      
      // Features
      tangleFree: true,
      callControl: 'Answer & End',
      musicControl: 'Volume Control',
      otherControl: 'Play & Pause',
      
      // Connectivity
      connector: 'Lightning',
      
      // Microphone
      microphone: true,
      
      // Compatibility
      compatibleModels: 'Mobile Phone, PC, Tablet',
      
      // Additional
      connectivity: 'Wired',
    },
    prices: [
      { platform: 'Amazon', price: 499, affiliateLink: 'https://amazon.in' },
      { platform: 'Flipkart', price: 499, affiliateLink: 'https://flipkart.com' },
    ],
  },
};

export default function ProductPage({ params }: ProductPageProps) {
  const product = demoProducts[params.slug];

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-800">Product Not Found</h1>
        <Link href="/earphones" className="text-primary-600 hover:underline mt-4 inline-block">
          Back to Earphones
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-primary-600">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/earphones" className="hover:text-primary-600">Earphones</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800">{product.name}</span>
      </nav>

      {/* Product Main Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div className="relative">
          <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-4">
            <Link 
              href={`/brands/${product.brand.slug}`}
              className="text-sm text-primary-600 hover:underline"
            >
              {product.brand.name}
            </Link>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-4">
            <RatingBadge rating={product.rating} reviewCount={product.reviewCount} />
          </div>

          <div className="text-3xl font-bold text-primary-600 mb-6">
            {formatPrice(product.price)}
          </div>

          <p className="text-gray-600 mb-6">{product.description}</p>

          {/* Price Comparison */}
          {product.prices && product.prices.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Where to Buy</h3>
              <PriceTable prices={product.prices} />
            </div>
          )}
        </div>
      </div>

      {/* Specifications */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Specifications</h2>
        <ProductSpecs specs={product.specs} />
      </div>
    </div>
  );
}
