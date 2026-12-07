'use client'

import { Search, ShoppingCart, UserRound, Menu } from '@sofiaflores/ui'
import { Button } from '@sofiaflores/ui/components/button'
import { LogoComplete } from '@sofiaflores/ui/components/logo'
import Link from 'next/link'
import { useState, type JSX } from 'react'

export default function Header(): JSX.Element {
  const [menuOpen, setMenuOpen] = useState(false)

  const navigation = [
    { label: 'Flores', href: '#flores' },
    { label: 'Comprar', href: '#produtos' },
    { label: 'Eventos', href: '#eventos' },
    { label: 'Sobre nós', href: '#sobre' },
  ]

  return (
    <header className='fixed inset-x-0 top-0 z-50 bg-[#414A43]'>
      <div className='mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 md:px-10 lg:px-14'>
        <Link href='/' aria-label='Sofia Flores - Início'>
          <LogoComplete className='w-36 text-[#FAF1E2] md:w-48' />
        </Link>

        <nav className='hidden items-center gap-10 lg:flex'>
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className='text-[#FAF1E2] text-[11px] uppercase tracking-wide transition-opacity hover:opacity-60'
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className='flex items-center gap-4 text-[#FAF1E2]'>
          <Link href='/' aria-label='Pesquisar'>
            <Search size={19} strokeWidth={1.5} />
          </Link>

          <Link href='/conta' aria-label='Minha conta'>
            <UserRound size={19} strokeWidth={1.5} />
          </Link>

          <Link href='/carrinho' aria-label='Carrinho'>
            <ShoppingCart size={19} strokeWidth={1.5} />
          </Link>

          <Button
            aria-label='Abrir menu'
            className='lg:hidden'
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu size={22} />
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav className='flex flex-col gap-5 bg-[#414A43] px-6 pb-6 lg:hidden'>
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className='text-[#FAF1E2] text-sm uppercase'
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
