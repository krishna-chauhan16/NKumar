import type { Metadata } from 'next'
import { DashboardHeader } from '@/components/dashboard/dashboard-header'
import { DashboardFooter } from '@/components/dashboard/dashboard-footer'
import { AuthGuard } from '@/components/auth/auth-guard'

export const metadata: Metadata = {
  title: 'Dashboard | N Kumar - The Bag Shop',
  description: 'Merchant & inventory management dashboard for N Kumar - The Bag Shop.',
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthGuard requiredRole="admin" fallbackRedirect="/">
      <div className="flex h-screen flex-col overflow-hidden bg-background text-foreground">
        <DashboardHeader />
        <main className="flex-1 overflow-y-auto w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </div>
        </main>
        <DashboardFooter />
      </div>
    </AuthGuard>
  )
}
