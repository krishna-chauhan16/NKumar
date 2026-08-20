import type { Metadata } from 'next'
import { SiteFooter } from '@/components/store/site-footer'

export const metadata: Metadata = {
  title: 'My Buyer Account | N. Kumar The Bag Shop (Nadiad)',
  description: 'Track orders, manage wishlist, saved delivery addresses, and custom bag manufacturing requests.',
}

export default function BuyerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  )
}
