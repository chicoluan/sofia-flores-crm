import z from 'zod'

export const ProductVariantSchema = z.object({
  productId: z.string().min(1),
  name: z.string().min(1, 'Variant name is required'),
  quantity: z.number().int().positive(),
  unit: z.string().default('unidade'),
  price: z.coerce.number().nonnegative(),
  sku: z.string().optional(),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
})

// TYPES
export type ProductVariant = z.infer<typeof ProductVariantSchema>
