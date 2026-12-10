import z from 'zod'

export const ProductSchema = z.object({
  name: z.string().min(1, 'Nome do produto é obrigatório.'),
  description: z.string().optional(),
  category: z.string().optional(),
  sku: z.string().optional(),
  isActive: z.boolean().default(true),
})

// TYPES
export type ProductFormInput = z.input<typeof ProductSchema>
export type ProductForm = z.output<typeof ProductSchema>
