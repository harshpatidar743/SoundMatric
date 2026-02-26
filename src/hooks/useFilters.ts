import { useState, useCallback } from 'react';
import { FilterParams } from '@/types/product';

export const useFilters = () => {
  const [filters, setFilters] = useState<FilterParams>({});

  const updateFilter = useCallback((key: keyof FilterParams, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const removeFilter = useCallback((key: keyof FilterParams) => {
    setFilters((prev) => {
      const newFilters = { ...prev };
      delete newFilters[key];
      return newFilters;
    });
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({});
  }, []);

  const hasActiveFilters = Object.keys(filters).length > 0;

  return {
    filters,
    updateFilter,
    removeFilter,
    clearFilters,
    hasActiveFilters,
  };
};
