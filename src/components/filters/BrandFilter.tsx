'use client';

import React from 'react';
import { Brand } from '@/types/brand';

interface BrandFilterProps {
  brands: Brand[];
  selectedBrand: string | null;
  onChange: (brandId: string | null) => void;
}

export const BrandFilter: React.FC<BrandFilterProps> = ({ brands, selectedBrand, onChange }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <h3 className="font-semibold text-gray-800 mb-3">Brands</h3>
      <div className="space-y-2">
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="brand"
            checked={selectedBrand === null}
            onChange={() => onChange(null)}
            className="w-4 h-4 text-primary-600"
          />
          <span className="ml-2 text-gray-600">All Brands</span>
        </label>
        {brands.map((brand) => (
          <label key={brand.id} className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="brand"
              checked={selectedBrand === brand.id}
              onChange={() => onChange(brand.id)}
              className="w-4 h-4 text-primary-600"
            />
            <span className="ml-2 text-gray-600">{brand.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
