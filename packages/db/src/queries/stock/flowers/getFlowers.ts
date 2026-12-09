import { prisma } from '../../../client'

export async function getStockFlowers() {
  return prisma.flower.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  })
}
