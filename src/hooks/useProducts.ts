import { useEffect, useCallback } from 'react';
import { useProductStore } from '@/store/productStore';
import { productAPI } from '@/lib/api';
import { FilterParams } from '@/types/product';

export const useProducts = (initialFilters?: FilterParams) => {
  const { 
    products, 
    filters, 
    pagination, 
    isLoading, 
    error,
    setProducts, 
    setFilters, 
    setPagination, 
    setLoading, 
    setError 
  } = useProductStore();

  const fetchProducts = useCallback(async (params?: FilterParams) => {
    setLoading(true);
    setError(null);
    try {
      const response = await productAPI.getAll(params || filters);
      setProducts(response.data.products);
      setPagination(response.data.pagination);
    } catch (err: any) {
      setError(err.message || 'Error fetching products');
    } finally {
      setLoading(false);
    }
  }, [filters, setProducts, setPagination, setLoading, setError]);

  useEffect(() => {
    if (initialFilters) {
      setFilters(initialFilters);
    }
  }, [initialFilters, setFilters]);

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const updateFilters = useCallback((newFilters: Partial<FilterParams>) => {
    setFilters({ ...filters, ...newFilters, page: 1 });
  }, [filters, setFilters]);

  const changePage = useCallback((page: number) => {
    setFilters({ ...filters, page });
  }, [filters, setFilters]);

  return {
    products,
    filters,
    pagination,
    isLoading,
    error,
    fetchProducts,
    updateFilters,
    changePage,
  };
};

export const useProduct = (slug: string) => {
  const { selectedProduct, setSelectedProduct, isLoading, error, setLoading, setError } = useProductStore();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await productAPI.getBySlug(slug);
        setSelectedProduct(response.data);
      } catch (err: any) {
        setError(err.message || 'Error fetching product');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  return { product: selectedProduct, isLoading, error };
};
