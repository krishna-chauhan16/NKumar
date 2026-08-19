'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { CartProvider } from './cart-context'
import { CartDrawer } from './cart-drawer'
import { FloatingActions } from './floating-actions'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'

export function StoreShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const isDashboard = pathname?.startsWith('/dashboard')

  if (isDashboard) {
    return <CartProvider>{children}</CartProvider>
  }

  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
      <CartDrawer />
      <FloatingActions />
    </CartProvider>
  )
}
