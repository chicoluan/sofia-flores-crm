import z from 'zod'

// SCHEMA
export const DialogSchema = z.enum([
  'addClient',
  'addFlower',
  'addCatalog',
  'addProduct',
  'editCatalog',
  'editClient',
  'editProduct',
])

// TYPE
export type DialogType = z.infer<typeof DialogSchema>
