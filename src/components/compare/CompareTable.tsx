import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product';
import { formatPrice } from '@/utils/formatPrice';
import { getProductImage } from '@/lib/constants';

interface CompareTableProps {
  products: Product[];
  onRemove: (productId: string) => void;
}

export const CompareTable: React.FC<CompareTableProps> = ({ products, onRemove }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No products to compare</p>
        <p className="text-gray-400">Add products to compare them side by side</p>
      </div>
    );
  }

  const specs = [
    { key: 'image', label: 'Image' },
    { key: 'price', label: 'Price' },
    { key: 'brand', label: 'Brand' },
    { key: 'rating', label: 'Rating' },
    { key: 'batteryLife', label: 'Battery Life' },
    { key: 'bluetoothVersion', label: 'Bluetooth' },
    { key: 'anc', label: 'ANC' },
    { key: 'waterResistance', label: 'Water Resistance' },
    { key: 'driverSize', label: 'Driver Size' },
    { key: 'weight', label: 'Weight' },
  ];

  const getSpecValue = (product: Product, key: string): string => {
    switch (key) {
      case 'image':
        return product.image;
      case 'price':
        return formatPrice(product.price);
      case 'brand':
        return product.brand.name;
      case 'rating':
        return `${product.rating}/5`;
      case 'batteryLife':
        return product.specs?.batteryLife || '-';
      case 'bluetoothVersion':
        return product.specs?.bluetoothVersion || '-';
      case 'anc':
        return product.specs?.anc ? 'Yes' : 'No';
      case 'waterResistance':
        return product.specs?.waterResistance || '-';
      case 'driverSize':
        return product.specs?.driverSize || '-';
      case 'weight':
        return product.specs?.weight || '-';
      default:
        return '-';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full bg-white rounded-xl shadow-md">
        <thead>
          <tr>
            <th className="p-4 text-left text-gray-600 font-medium">Features</th>
            {products.map((product) => (
              <th key={product.id} className="p-4 text-center">
                <div className="relative">
                  <button
                    onClick={() => onRemove(product.id)}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm hover:bg-red-600"
                  >
                    ×
                  </button>
                  <Link href={`/${product.category.slug}/${product.slug}`}>
                    <div className="w-32 h-32 mx-auto relative mb-2">
                      <Image
                        src={getProductImage(product.image)}
                        alt={product.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <h3 className="font-semibold text-gray-800 hover:text-primary-600">{product.name}</h3>
                  </Link>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {specs.map((spec) => (
            <tr key={spec.key} className="border-t border-gray-100">
              <td className="p-4 text-gray-600 font-medium">{spec.label}</td>
              {products.map((product) => (
                <td key={`${product.id}-${spec.key}`} className="p-4 text-center">
                  {spec.key === 'image' ? (
                    <div className="w-20 h-20 mx-auto relative">
                      <Image
                        src={getProductImage(product.image)}
                        alt={product.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <span className="text-gray-800">{getSpecValue(product, spec.key)}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
