import z from 'zod'

export const CatalogSchema = z.object({
  name: z.string().min(1, 'Nome do catálogo é obrigatório'),
  description: z.string().optional(),
  isActive: z.boolean().default(true),
})

// TYPES
export type CatalogFormInput = z.input<typeof CatalogSchema>
export type Catalog = z.output<typeof CatalogSchema>
