import type { Metadata } from 'next'
import { SiteFooter } from '@/components/store/site-footer'
import { AuthGuard } from '@/components/auth/auth-guard'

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
    <AuthGuard fallbackRedirect="/">
      <div className="flex min-h-screen flex-col bg-background">
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
    </AuthGuard>
  )
}
