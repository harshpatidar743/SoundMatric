import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().optional(),
  brandId: z.string().min(1, 'Brand is required'),
  categoryId: z.string().min(1, 'Category is required'),
  price: z.number().positive('Price must be positive'),
  rating: z.number().min(0).max(5).optional(),
  launchDate: z.string().optional(),
  specs: z.object({
    batteryLife: z.string().optional(),
    bluetoothVersion: z.string().optional(),
    anc: z.boolean().optional(),
    waterResistance: z.string().optional(),
    driverSize: z.string().optional(),
    weight: z.string().optional(),
    connectivity: z.string().optional(),
    chargingTime: z.string().optional(),
    color: z.string().optional(),
  }).optional(),
  prices: z.array(z.object({
    platform: z.string(),
    price: z.number(),
    affiliateLink: z.string().optional(),
  })).optional(),
});

export const updateProductSchema = createProductSchema.partial();

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
