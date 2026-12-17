import { randomUUID } from 'node:crypto'
import { prisma } from '../../client'
import type { ProductForm } from '../../schemas/product/ProductSchema'

function createSlug(name: string): string {
  const normalizedName = name
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

  return `${normalizedName || 'produto'}-${randomUUID().slice(0, 8)}`
}

export async function addProduct(data: ProductForm) {
  return prisma.product.create({
    data: {
      name: data.name,
      slug: createSlug(data.name),
      description: data.description?.trim() || null,
      category: data.category?.trim() || null,
      sku: data.sku?.trim() || null,
      isActive: data.isActive,
      variants: {
        create: data.variants.map((variant, index) => ({
          ...variant,
          sku: variant.sku?.trim() || null,
          sortOrder: index,
        })),
      },
      images: {
        create: data.images.map((image, index) => ({
          ...image,
          isPrimary: index === 0,
          sortOrder: index,
        })),
      },
    },
    include: {
      variants: true,
      images: true,
    },
  })
}
