export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  brand: Brand;
  brandId: string;
  category: Category;
  categoryId: string;
  price: number;
  rating: number;
  reviewCount: number;
  launchDate?: string;
  image: string;
  specs?: ProductSpec;
  prices?: ProductPrice[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductSpec {
  id: string;
  productId: string;
  
  // General
  model?: string;
  title?: string;
  warranty?: string;
  boxContents?: string;
  
  // Design
  type?: string;
  design?: string;
  openOrClosedBack?: string;
  fit?: string;
  
  // Performance
  driverType?: string;
  
  // Physical Design
  cableLength?: string;
  foldableDesign?: boolean;
  colours?: string;
  driverSize?: string;
  
  // Features
  tangleFree?: boolean;
  callControl?: string;
  musicControl?: string;
  otherControl?: string;
  
  // Connectivity
  connector?: string;
  
  // Microphone
  microphone?: boolean;
  
  // Compatibility
  compatibleModels?: string;
  
  // Battery (for wireless)
  batteryLife?: string;
  chargingTime?: string;
  
  // Bluetooth (for wireless)
  bluetoothVersion?: string;
  bluetoothRange?: string;
  
  // Audio
  frequencyResponse?: string;
  impedance?: string;
  sensitivity?: string;
  
  // ANC
  anc?: boolean;
  
  // Water Resistance
  waterResistance?: string;
  
  // Weight
  weight?: string;
  
  // Additional
  connectivity?: string;
}

export interface ProductPrice {
  id: string;
  productId: string;
  platform: string;
  price: number;
  affiliateLink?: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface ProductsResponse {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface FilterParams {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  anc?: boolean;
  batteryLife?: string;
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}
