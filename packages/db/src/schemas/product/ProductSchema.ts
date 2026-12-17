import z from 'zod'
import { ProductImageSchema } from './ProductImageSchema'

const ProductVariantFormSchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome da opção.'),
  quantity: z.number().int().positive().default(1),
  unit: z.string().trim().min(1).default('unidade'),
  price: z.number().min(0, 'O preço deve ser maior ou igual a zero'),
  sku: z.string().trim().optional().or(z.literal('')),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().nonnegative().default(0),
})

const ProductImageFormSchema = ProductImageSchema.omit({ productId: true })

export const ProductSchema = z.object({
  name: z.string().trim().min(1, 'Nome do produto é obrigatório.'),
  description: z.string().optional(),
  category: z.string().optional(),
  sku: z.string().optional(),
  isActive: z.boolean().default(true),
  variants: z.array(ProductVariantFormSchema).min(1),
  images: z.array(ProductImageFormSchema).default([]),
})

// TYPES
export type ProductFormInput = z.input<typeof ProductSchema>
export type ProductForm = z.output<typeof ProductSchema>
