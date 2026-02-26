'use client';

import React from 'react';

interface BatteryFilterProps {
  selectedBattery: string | null;
  onChange: (battery: string | null) => void;
}

const batteryOptions = [
  { value: '4', label: 'Under 4 hours' },
  { value: '4-8', label: '4-8 hours' },
  { value: '8-12', label: '8-12 hours' },
  { value: '12', label: '12+ hours' },
];

export const BatteryFilter: React.FC<BatteryFilterProps> = ({ selectedBattery, onChange }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <h3 className="font-semibold text-gray-800 mb-3">Battery Life</h3>
      <div className="space-y-2">
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="battery"
            checked={selectedBattery === null}
            onChange={() => onChange(null)}
            className="w-4 h-4 text-primary-600"
          />
          <span className="ml-2 text-gray-600">Any</span>
        </label>
        {batteryOptions.map((option) => (
          <label key={option.value} className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="battery"
              checked={selectedBattery === option.value}
              onChange={() => onChange(option.value)}
              className="w-4 h-4 text-primary-600"
            />
            <span className="ml-2 text-gray-600">{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
