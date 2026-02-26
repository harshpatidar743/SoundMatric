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
  'oneplus-nord-buds-2r': {
    id: '1',
    name: 'OnePlus Nord Buds 2R',
    slug: 'oneplus-nord-buds-2r',
    description: 'The OnePlus Nord Buds 2R are feature-packed wireless earbuds with 12.4mm drivers, 20 hours of playback, and AI noise cancellation for crystal-clear calls.',
    price: 2299,
    rating: 4.3,
    reviewCount: 2456,
    image: 'https://placehold.co/400x400?text=OnePlus+Nord+Buds+2R',
    brand: { name: 'OnePlus', slug: 'oneplus' },
    category: { name: 'Earbuds', slug: 'buds' },
    launchDate: '2023-07-05',
    specs: {
      // General
      model: 'Nord Buds 2R',
      series: 'OnePlus Nord',
      title: 'OnePlus Nord Buds 2R',
      warranty: '1 Year',
      boxContents: '1 Pair of Earbuds, Charging Case, User Manual Guide, Safety and Warranty Card, Charging Cable Type-C, Red Cable Club Card, 2 Pair of Additional Ear Tips',
      
      // Design
      type: 'Wireless',
      design: 'In ear canalphone',
      openOrClosedBack: 'Closed Back',
      fit: 'In the Ear',
      
      // Performance
      driverType: 'Dynamic Driver',
      sensitivity: '111 dB/mw',
      frequencyResponse: '20 Hz - 20000 Hz',
      
      // Physical Design
      eartipSize: 'Large, Medium, Small',
      weight: '38 gm',
      colours: 'Triple Blue, Deep Grey',
      driverSize: '12.4 mm',
      dimensions: 'Eartips: 28.5 x 20.2 x 23 mm, Carrying case: 68.9 x 36.6 x 28.2 mm',
      
      // Features
      replaceableEarbuds: true,
      callControl: 'Answer / End',
      musicControl: 'Volume Control',
      
      // Connectivity
      connector: 'Bluetooth',
      bluetoothVersion: '5.3',
      bluetoothRange: '10 meter',
      bluetoothFeatures: 'Auto Pairing',
      
      // Microphone
      microphone: true,
      
      // Battery
      batteryType: 'Li-ion',
      batteryLife: '20 Hours',
      batteryCapacity: '480 mAh',
      chargingType: 'USB Type-C',
      
      // Compatibility
      compatibleModels: 'Mobile Phone, PC, Tablet',
      
      // Additional
      anc: false,
      waterResistance: null,
    },
    prices: [
      { platform: 'Amazon', price: 2299, affiliateLink: 'https://amazon.in' },
      { platform: 'Flipkart', price: 2299, affiliateLink: 'https://flipkart.com' },
      { platform: 'OnePlus Store', price: 2299, affiliateLink: 'https://oneplus.com' },
    ],
  },
  'portronics-conch-theta-l': {
    id: '2',
    name: 'Portronics Conch Theta L',
    slug: 'portronics-conch-theta-l',
    description: 'Premium wired earphones with high-quality sound and built-in microphone.',
    price: 499,
    rating: 4.2,
    reviewCount: 156,
    image: 'https://placehold.co/400x400?text=Portronics+Conch+Theta+L',
    brand: { name: 'Portronics', slug: 'portronics' },
    category: { name: 'Earbuds', slug: 'buds' },
    launchDate: '2025-07-21',
    specs: {
      model: 'Conch Theta L',
      title: 'Portronics Conch Theta L Wired Earphones',
      warranty: '3 Months',
      boxContents: 'Earphone, User Manual, Warranty Card',
      type: 'Wired',
      design: 'Canalphone',
      openOrClosedBack: 'Closed Back',
      fit: 'In Ear',
      driverType: 'Dynamic',
      cableLength: '1.2 Meter',
      foldableDesign: true,
      colours: 'White',
      driverSize: '14.2 mm',
      tangleFree: true,
      callControl: 'Answer & End',
      musicControl: 'Volume Control, Play & Pause',
      microphone: true,
      connector: '3.5mm Jack',
      compatibleModels: 'Mobile Phone, PC, Tablet, Laptop',
      frequencyResponse: '20Hz - 20000Hz',
      impedance: '16 Ohm',
      sensitivity: '98dB',
      connectivity: 'Wired',
      weight: '20g',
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
        <Link href="/buds" className="text-primary-600 hover:underline mt-4 inline-block">
          Back to Earbuds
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
        <Link href="/buds" className="hover:text-primary-600">Earbuds</Link>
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
