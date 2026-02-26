import prisma from '../config/db.js';

export class ProductService {
  async getProductsByCategory(categorySlug: string, options: any = {}) {
    const { limit = 20, page = 1, sort = 'newest' } = options;
    
    const orderBy: any = {};
    switch (sort) {
      case 'price_asc':
        orderBy.price = 'asc';
        break;
      case 'price_desc':
        orderBy.price = 'desc';
        break;
      case 'rating':
        orderBy.rating = 'desc';
        break;
      default:
        orderBy.createdAt = 'desc';
    }

    const products = await prisma.product.findMany({
      where: {
        category: { slug: categorySlug },
      },
      include: {
        brand: true,
        category: true,
        specs: true,
      },
      orderBy,
      take: limit,
      skip: (page - 1) * limit,
    });

    return products;
  }

  async getProductsByBrand(brandSlug: string, options: any = {}) {
    const { limit = 20, page = 1 } = options;

    const products = await prisma.product.findMany({
      where: {
        brand: { slug: brandSlug },
      },
      include: {
        brand: true,
        category: true,
        specs: true,
      },
      take: limit,
      skip: (page - 1) * limit,
    });

    return products;
  }

  async searchProducts(query: string, options: any = {}) {
    const { limit = 20, page = 1 } = options;

    const products = await prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: {
        brand: true,
        category: true,
        specs: true,
      },
      take: limit,
      skip: (page - 1) * limit,
    });

    return products;
  }

  async getFilteredProducts(filters: any) {
    const { category, brand, minPrice, maxPrice, anc, batteryLife, sort, page = 1, limit = 20 } = filters;

    const where: any = {};

    if (category) {
      where.category = { slug: category };
    }

    if (brand) {
      where.brand = { slug: brand };
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = minPrice;
      if (maxPrice) where.price.lte = maxPrice;
    }

    const orderBy: any = {};
    if (sort) {
      switch (sort) {
        case 'price_asc':
          orderBy.price = 'asc';
          break;
        case 'price_desc':
          orderBy.price = 'desc';
          break;
        case 'rating':
          orderBy.rating = 'desc';
          break;
        default:
          orderBy.createdAt = 'desc';
      }
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        brand: true,
        category: true,
        specs: true,
      },
      orderBy,
      take: limit,
      skip: (page - 1) * limit,
    });

    const total = await prisma.product.count({ where });

    return {
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }
}

export default new ProductService();
