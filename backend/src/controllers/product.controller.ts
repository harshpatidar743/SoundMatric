import { Request, Response } from 'express';
import prisma from '../config/db.js';
import { slugify } from '../utils/slugify.js';

export const getAllProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, brand, minPrice, maxPrice, search, sort, page = '1', limit = '20' } = req.query;

    const where: any = {};

    if (category) {
      where.category = { slug: category as string };
    }

    if (brand) {
      where.brand = { slug: brand as string };
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice as string);
      if (maxPrice) where.price.lte = parseFloat(maxPrice as string);
    }

    if (search) {
      where.OR = [
        { name: { contains: search as string, mode: 'insensitive' } },
        { description: { contains: search as string, mode: 'insensitive' } },
      ];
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
        case 'newest':
          orderBy.launchDate = 'desc';
          break;
        default:
          orderBy.createdAt = 'desc';
      }
    }

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          brand: true,
          category: true,
          specs: true,
          prices: true,
        },
        orderBy,
        skip,
        take: limitNum,
      }),
      prisma.product.count({ where }),
    ]);

    res.json({
      products,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Error fetching products' });
  }
};

export const getProductBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        brand: true,
        category: true,
        specs: true,
        prices: true,
      },
    });

    if (!product) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product' });
  }
};

export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        brand: true,
        category: true,
        specs: true,
        prices: true,
      },
    });

    if (!product) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product' });
  }
};

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, description, brandId, categoryId, price, rating, launchDate, image, specs, prices } = req.body;

    const product = await prisma.product.create({
      data: {
        name,
        slug: slugify(name),
        description,
        brandId,
        categoryId,
        price: parseFloat(price),
        rating: rating || 0,
        launchDate: launchDate ? new Date(launchDate) : null,
        image,
        specs: specs ? { create: specs } : undefined,
        prices: prices ? { create: prices } : undefined,
      },
      include: {
        brand: true,
        category: true,
        specs: true,
        prices: true,
      },
    });

    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ message: 'Error creating product' });
  }
};

export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, description, brandId, categoryId, price, rating, launchDate, image, specs, prices } = req.body;

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(name && { name, slug: slugify(name) }),
        ...(description && { description }),
        ...(brandId && { brandId }),
        ...(categoryId && { categoryId }),
        ...(price && { price: parseFloat(price) }),
        ...(rating !== undefined && { rating }),
        ...(launchDate && { launchDate: new Date(launchDate) }),
        ...(image && { image }),
      },
      include: {
        brand: true,
        category: true,
        specs: true,
        prices: true,
      },
    });

    if (specs) {
      await prisma.productSpec.update({
        where: { productId: id },
        data: specs,
      });
    }

    if (prices) {
      await prisma.productPrice.deleteMany({ where: { productId: id } });
      await prisma.productPrice.createMany({
        data: prices.map((p: any) => ({ ...p, productId: id })),
      });
    }

    res.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ message: 'Error updating product' });
  }
};

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    await prisma.product.delete({ where: { id } });
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product' });
  }
};

export const getCompareProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { ids } = req.query;
    
    if (!ids) {
      res.status(400).json({ message: 'Product IDs required' });
      return;
    }

    const productIds = (ids as string).split(',');
    
    if (productIds.length > 3) {
      res.status(400).json({ message: 'Maximum 3 products can be compared' });
      return;
    }

    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
      include: {
        brand: true,
        category: true,
        specs: true,
        prices: true,
      },
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products for comparison' });
  }
};

export const getRelatedProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { limit = '4' } = req.query;

    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true, brand: true },
    });

    if (!product) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }

    const relatedProducts = await prisma.product.findMany({
      where: {
        id: { not: id },
        categoryId: product.categoryId,
      },
      include: {
        brand: true,
        specs: true,
      },
      take: parseInt(limit as string),
    });

    res.json(relatedProducts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching related products' });
  }
};
