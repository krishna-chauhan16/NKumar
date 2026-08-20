'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getActiveUser, UserRole } from '@/lib/auth-store'
import { toast } from 'sonner'

interface AuthGuardProps {
  children: React.ReactNode
  requiredRole?: UserRole
  fallbackRedirect?: string
}

export function AuthGuard({
  children,
  requiredRole,
  fallbackRedirect = '/',
}: AuthGuardProps) {
  // ── [TEMPORARILY DISABLED: Allow all dashboard and buyer pages to open without login] ──
  return <>{children}</>

  /*
  const router = useRouter()
  const [authorized, setAuthorized] = useState<boolean | null>(null)

  useEffect(() => {
    const checkAuth = () => {
      const user = getActiveUser()

      // 1. Not logged in at all
      if (!user) {
        setAuthorized(false)
        toast.error('Please sign in to access this page.')
        router.replace(fallbackRedirect)
        return
      }

      // 2. Specific role required (e.g. 'admin' for dashboard)
      if (requiredRole && user.role !== requiredRole) {
        setAuthorized(false)
        if (requiredRole === 'admin') {
          toast.error('Access restricted. Admin privileges required.')
          router.replace(user.role === 'buyer' ? '/buyer' : fallbackRedirect)
        } else {
          toast.error(`This area requires ${requiredRole} access.`)
          router.replace(fallbackRedirect)
        }
        return
      }

      // 3. Authorized!
      setAuthorized(true)
    }

    checkAuth()

    const handleAuthChange = () => {
      checkAuth()
    }

    window.addEventListener('auth_state_changed', handleAuthChange)
    window.addEventListener('storage', handleAuthChange)

    return () => {
      window.removeEventListener('auth_state_changed', handleAuthChange)
      window.removeEventListener('storage', handleAuthChange)
    }
  }, [router, requiredRole, fallbackRedirect])

  if (authorized === null || authorized === false) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center space-y-3 bg-background text-foreground">
        <div className="size-8 animate-spin rounded-full border-3 border-primary border-t-transparent" />
        <p className="text-xs text-muted-foreground font-medium">Verifying access permissions...</p>
      </div>
    )
  }

  return <>{children}</>
  */
}
