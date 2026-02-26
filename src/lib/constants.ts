export const CATEGORIES = [
  { name: 'Earbuds', slug: 'buds', icon: '🎧' },
  { name: 'Speakers', slug: 'speakers', icon: '🔊' },
  { name: 'Neckbands', slug: 'neckbands', icon: '🎤' },
];

export const PRICE_RANGES = [
  { label: 'Under ₹1,000', min: 0, max: 1000 },
  { label: '₹1,000 - ₹5,000', min: 1000, max: 5000 },
  { label: '₹5,000 - ₹10,000', min: 5000, max: 10000 },
  { label: '₹10,000 - ₹20,000', min: 10000, max: 20000 },
  { label: 'Above ₹20,000', min: 20000, max: null },
];

export const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Rating', value: 'rating' },
];

export const PLATFORMS = ['Amazon', 'Flipkart', 'Reliance Digital', 'Croma', 'Other'];

// Image Placeholders (using SVG for better quality and fallback support)
export const IMAGE_PLACEHOLDERS = {
  buds: '/images/placeholder.svg',
  speakers: '/images/placeholder.svg',
  neckbands: '/images/placeholder.svg',
  default: '/images/placeholder.svg',
};

export const DEFAULT_PRODUCT_IMAGE = '/images/placeholder.svg';
export const DEFAULT_BRAND_LOGO = '/images/placeholder.svg';

// Image Helper Functions
export const getCategoryPlaceholder = (category: string): string => {
  switch (category.toLowerCase()) {
    case 'buds':
    case 'earbuds':
      return IMAGE_PLACEHOLDERS.buds;
    case 'speakers':
      return IMAGE_PLACEHOLDERS.speakers;
    case 'neckbands':
      return IMAGE_PLACEHOLDERS.neckbands;
    default:
      return IMAGE_PLACEHOLDERS.default;
  }
};

export const getProductImage = (image: string | null | undefined): string => {
  if (!image || image.trim() === '') {
    return DEFAULT_PRODUCT_IMAGE;
  }
  return image;
};

export const getBrandLogo = (logo: string | null | undefined): string => {
  if (!logo || logo.trim() === '') {
    return DEFAULT_BRAND_LOGO;
  }
  return logo;
};
