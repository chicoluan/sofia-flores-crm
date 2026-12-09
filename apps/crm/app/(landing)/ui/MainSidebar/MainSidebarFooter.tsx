'use client'

import { authClient } from '@sofiaflores/better-auth/auth-client'
import { EllipsisVertical, LogOut } from '@sofiaflores/ui'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@sofiaflores/ui/components/dropdown-menu'
import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@sofiaflores/ui/components/sidebar'
import UserAvatar from '@sofiaflores/ui/components/userAvatar'
import { useRouter } from 'next/navigation'
import type { JSX } from 'react'

export default function MainSidebarFooter(): JSX.Element {
  const { open, isMobile } = useSidebar()
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await authClient.signOut()
      router.refresh()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <SidebarFooter className='gap-2 p-2'>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            size='lg'
            className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
          >
            <UserAvatar className='size-8' />
            <div
              className={open ? 'flex items-center justify-between' : 'hidden'}
            >
              <div className='flex flex-col text-nowrap text-sm'>
                <p className='font-semibold text-sm'>Sofia Flores Cariri</p>
                <p className='font-normal text-xs'>
                  sofiaflorescariri@gmail.com
                </p>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <EllipsisVertical className='size-4 hover:cursor-pointer' />
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  className='w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg'
                  side={isMobile ? 'bottom' : 'right'}
                  align='end'
                  sideOffset={4}
                >
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  )
}
