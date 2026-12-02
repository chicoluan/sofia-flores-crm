import { prisma } from '../../client'
import type { ClientForm } from '../../schemas/clients/ClientFormSchema'

export async function updateClient(clientId: string, data: ClientForm) {
  return prisma.client.updateMany({
    where: { id: clientId },
    data: {
      firstname: data.firstName,
      lastname: data.lastName || null,
      cpf: data.cpf || null,
      birthday: data.birthday
        ? new Date(`${data.birthday}T00:00:00.000Z`)
        : null,
      phone: data.phone || null,
      email: data.email || null,
      notes: data.notes || null,
    },
  })
}
