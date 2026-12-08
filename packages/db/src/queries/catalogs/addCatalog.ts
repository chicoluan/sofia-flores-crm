import { prisma } from '../../client'
import type { Catalog } from '../../schemas/catalog/CatalogSchema'

function generateSlug(name: string): string {
  return name
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export async function addCatalog(data: Catalog) {
  const slug = generateSlug(data.name)
  return await prisma.catalog.create({
    data: {
      name: data.name,
      slug,
      description: data.description || null,
      isActive: data.isActive,
    },
  })
}
