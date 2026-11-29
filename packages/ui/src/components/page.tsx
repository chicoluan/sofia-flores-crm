import type { HTMLAttributes, JSX, ReactNode } from 'react'

import { cn } from '../lib/utils'
import { typographyVariants } from './typography'

type PageRootProps = HTMLAttributes<HTMLElement>

const PageRoot = ({ className, ...props }: PageRootProps): JSX.Element => {
  return (
    <article
      className={cn('mb-4 flex h-full flex-1 flex-col', className)}
      {...props}
    />
  )
}

type PageHeaderProps = HTMLAttributes<HTMLElement>

const PageHeader = ({ className, ...props }: PageHeaderProps): JSX.Element => {
  return (
    <header
      className={cn(
        'sticky top-0 z-10 mx-4 flex min-h-16 shrink-0 items-center justify-between rounded-xl border border-sidebar-border bg-zinc-50 px-6 shadow-md dark:bg-card',
        className,
      )}
      {...props}
    />
  )
}

type PageTitleProps = {
  className?: string
  children: ReactNode
}

const PageTitle = ({ className, ...props }: PageTitleProps): JSX.Element => {
  return (
    <h1
      className={typographyVariants({
        className: cn('', className),
        variant: 'title',
      })}
      {...props}
    />
  )
}

type PageContentProps = HTMLAttributes<HTMLElement>

const PageContent = ({
  className,
  ...props
}: PageContentProps): JSX.Element => {
  return <section className={cn('flex-1 p-0 lg:px-5', className)} {...props} />
}

type PageFooterProps = HTMLAttributes<HTMLElement>

const PageFooter = ({ className, ...props }: PageFooterProps): JSX.Element => {
  return (
    <footer
      className={cn('shrink-0 border-t p-4 lg:px-5', className)}
      {...props}
    />
  )
}

type PageProps = typeof PageRoot & {
  Header: typeof PageHeader
  Title: typeof PageTitle
  Content: typeof PageContent
  Footer: typeof PageFooter
}

const Page = PageRoot as PageProps

Page.Header = PageHeader
Page.Title = PageTitle
Page.Content = PageContent
Page.Footer = PageFooter

export default Page
