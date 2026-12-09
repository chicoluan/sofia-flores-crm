import z from 'zod'

export const ProductSchema = z.object({
  catalogId: z.string().min(1),
  name: z.string().min(1, 'Product name is required'),
  slug: z.string().min(1, 'Slug is required'),
  description: z.string().optional(),
  category: z.string().optional(),
  sku: z.string().optional(),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
})

// TYPES
export type Product = z.infer<typeof ProductSchema>
