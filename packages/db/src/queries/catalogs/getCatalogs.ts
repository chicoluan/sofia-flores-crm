import { prisma } from '../../client'

export async function getCatalogs() {
  return prisma.catalog.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  })
}
