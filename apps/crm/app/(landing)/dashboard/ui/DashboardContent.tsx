import Image from 'next/image'
import type { JSX } from 'react'

type DashboardContentProps = {
  user: {
    name: string
    email: string
    image?: string | null
  }
}

export default function DashboardContent({
  user,
}: DashboardContentProps): JSX.Element {
  console.log(user)
  return (
    <div className='grid flex-1 grid-cols-1 gap-4 overflow-auto md:grid-cols-2 xl:grid-cols-3'>
      <div className='row-span-2 rounded-xl border bg-card p-6 shadow-sm'>
        <div className='flex flex-col items-center text-center'>
          <div className='relative flex size-24 items-center justify-center rounded-full bg-muted'>
            {user.image && (
              <Image
                className='rounded-full object-cover'
                src={user.image}
                alt={user.name}
                fill
                sizes='96px'
              />
            )}
          </div>

          <h3 className='mt-3 font-medium text-lg'>{user.name}</h3>

          <p className='text-muted-foreground text-xs'>{user.email}</p>

          <p className='mt-2 text-sm'>
            <span className='text-green-500'>●</span> Loja Aberta | Aceitando
            Pedidos
          </p>
        </div>

        <div className='mt-8 space-y-3'>
          <p className='text-muted-foreground text-xs uppercase tracking-wide'>
            Visão rápida
          </p>

          <p className='text-sm'>12 pedidos em andamento</p>
          <p className='text-sm'>R$ 4.280,00 a receber</p>
          <p className='text-sm'>4 itens com estoque baixo</p>
          <p className='text-sm'>2 eventos nos próximos 7 dias</p>
        </div>
      </div>

      {/* Faturamento */}
      <div className='rounded-xl border bg-card p-6 shadow-sm'>
        <p className='text-muted-foreground text-sm'>Faturamento de Hoje</p>

        <h3 className='mt-2 font-semibold text-2xl'>R$ 2.480,00</h3>

        <p className='mt-2 text-muted-foreground text-sm'>+12,4% vs. ontem</p>

        <div className='mt-4 border-t pt-3 text-sm'>8 pedidos hoje</div>
      </div>

      {/* Entregas */}
      <div className='rounded-xl border bg-card p-6 shadow-sm'>
        <p className='text-muted-foreground text-sm'>Entregas Próximas</p>

        <h3 className='mt-2 font-semibold text-2xl'>5 entregas</h3>

        <p className='mt-2 text-muted-foreground text-sm'>Próxima: 10:30</p>

        <div className='mt-4 border-t pt-3 text-sm'>2 aguardando produção</div>
      </div>

      {/* Agenda */}
      <div className='rounded-xl border bg-card p-6 shadow-sm'>
        <p className='text-muted-foreground text-sm'>Agenda de hoje</p>

        <h3 className='mt-2 font-semibold text-2xl'>3 eventos</h3>

        <p className='mt-2 text-muted-foreground text-sm'>2 montagens hoje</p>

        <div className='mt-4 border-t pt-3 text-sm'>1 entrega agendada</div>
      </div>

      {/* Clientes */}
      <div className='rounded-xl border bg-card p-6 shadow-sm'>
        <p className='text-muted-foreground text-sm'>Clientes Especiais Hoje</p>

        <h3 className='mt-2 font-semibold text-2xl'>3 aniversários</h3>

        <p className='mt-2 text-muted-foreground text-sm'>
          2 clientes recorrentes
        </p>

        <div className='mt-4 border-t pt-3 text-sm'>1 lembrete especial</div>
      </div>
    </div>
  )
}
