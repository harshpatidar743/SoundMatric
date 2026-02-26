import { Request, Response } from 'express';
import prisma from '../config/db.js';
import { slugify } from '../utils/slugify.js';

export const getAllBrands = async (req: Request, res: Response): Promise<void> => {
  try {
    const brands = await prisma.brand.findMany({
      include: {
        _count: {
          select: { products: true },
        },
      },
      orderBy: { name: 'asc' },
    });
    res.json(brands);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching brands' });
  }
};

export const getBrandBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const brand = await prisma.brand.findUnique({
      where: { slug },
      include: {
        products: {
          include: {
            category: true,
            specs: true,
          },
        },
      },
    });

    if (!brand) {
      res.status(404).json({ message: 'Brand not found' });
      return;
    }

    res.json(brand);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching brand' });
  }
};

export const createBrand = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, logo } = req.body;

    const existingBrand = await prisma.brand.findUnique({ where: { name } });
    if (existingBrand) {
      res.status(400).json({ message: 'Brand already exists' });
      return;
    }

    const brand = await prisma.brand.create({
      data: {
        name,
        slug: slugify(name),
        logo,
      },
    });

    res.status(201).json(brand);
  } catch (error) {
    res.status(500).json({ message: 'Error creating brand' });
  }
};

export const updateBrand = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, logo } = req.body;

    const brand = await prisma.brand.update({
      where: { id },
      data: {
        ...(name && { name, slug: slugify(name) }),
        ...(logo && { logo }),
      },
    });

    res.json(brand);
  } catch (error) {
    res.status(500).json({ message: 'Error updating brand' });
  }
};

export const deleteBrand = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    await prisma.brand.delete({ where: { id } });
    res.json({ message: 'Brand deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting brand' });
  }
};
