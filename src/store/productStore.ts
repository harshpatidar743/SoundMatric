import { create } from 'zustand';
import { Product, FilterParams, ProductsResponse } from '@/types/product';

interface ProductStore {
  products: Product[];
  selectedProduct: Product | null;
  compareProducts: Product[];
  filters: FilterParams;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  } | null;
  isLoading: boolean;
  error: string | null;
  
  setProducts: (products: Product[]) => void;
  setSelectedProduct: (product: Product | null) => void;
  addToCompare: (product: Product) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  setFilters: (filters: FilterParams) => void;
  setPagination: (pagination: ProductsResponse['pagination']) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  selectedProduct: null,
  compareProducts: [],
  filters: {},
  pagination: null,
  isLoading: false,
  error: null,

  setProducts: (products) => set({ products }),
  
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  
  addToCompare: (product) => set((state) => {
    if (state.compareProducts.length >= 3) {
      return state;
    }
    if (state.compareProducts.find((p) => p.id === product.id)) {
      return state;
    }
    return { compareProducts: [...state.compareProducts, product] };
  }),
  
  removeFromCompare: (productId) => set((state) => ({
    compareProducts: state.compareProducts.filter((p) => p.id !== productId),
  })),
  
  clearCompare: () => set({ compareProducts: [] }),
  
  setFilters: (filters) => set({ filters }),
  
  setPagination: (pagination) => set({ pagination }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setError: (error) => set({ error }),
}));
