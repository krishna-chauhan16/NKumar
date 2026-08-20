'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminRoutePage() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/dashboard')
  }, [router])

  return (
    <div className="flex min-h-[60vh] items-center justify-center text-xs text-muted-foreground">
      Redirecting to Admin Operations Dashboard...
    </div>
  )
}
