import z from 'zod'

export const ProductImageSchema = z.object({
  productId: z.string().min(1),
  storageKey: z.string().min(1),
  provider: z.enum(['minio', 'google-drive']),
  fileName: z.string().min(1),
  mimeType: z.string().min(1),
  size: z.number().int().positive(),
  altText: z.string().optional(),
  isPrimary: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
})

// TYPES
export type ProductImage = z.infer<typeof ProductImageSchema>
