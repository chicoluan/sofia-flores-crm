import { prisma } from '../../client'

export async function deleteProduct(productId: string) {
  return prisma.product.delete({
    where: {
      id: productId,
    },
  })
}
