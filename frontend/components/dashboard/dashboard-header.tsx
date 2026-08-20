'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import {
  Bell,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  LogOut,
  Menu,
  Package,
  Search,
  ShieldCheck,
  Store,
  User,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { logoutActiveUser } from '@/lib/auth-store'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { BranchSwitcher } from '@/components/pos/branch-switcher'

export function DashboardHeader() {
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = () => {
    setLoggingOut(true)
    try {
      logoutActiveUser()
      toast.success('Logged out successfully')
      setTimeout(() => {
        router.push('/')
      }, 300)
    } catch (e) {
      console.error('Logout error:', e)
      router.push('/')
    }
  }

  return (
    <header className="shrink-0 sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Brand / Logo */}
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary font-serif text-base font-bold text-primary-foreground shadow-sm">
              NK
            </span>
            <div className="flex flex-col leading-none">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-base font-bold text-foreground sm:text-lg">
                  N Kumar
                </span>
                <span className="rounded bg-gold/15 px-1.5 py-0.5 text-[10px] font-semibold text-gold-foreground uppercase tracking-wider">
                  Nadiad Admin
                </span>
              </div>
              <span className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                Nexus-1 Showroom & Workshop
              </span>
            </div>
          </Link>

          {/* Quick Nav for desktop */}
          <nav className="hidden md:flex items-center gap-1 ml-4 border-l border-border pl-4">
            <Link
              href="/dashboard"
              className="rounded-lg bg-secondary px-3 py-1.5 text-xs font-semibold text-primary transition-colors"
            >
              Overview
            </Link>
            <Link
              href="/pos"
              className="flex items-center gap-1.5 rounded-lg bg-primary/10 border border-primary/20 px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <CreditCard className="size-3.5" />
              POS Counter
            </Link>
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Store className="size-3.5" />
              Live Store
              <ExternalLink className="size-3 opacity-60" />
            </Link>
          </nav>
        </div>

        {/* Center: Branch Switcher & Quick Search (Desktop) */}
        <div className="hidden lg:flex items-center gap-2 max-w-md flex-1">
          <BranchSwitcher showAllOption={true} />
        </div>

        {/* Right: Status & Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live sync pill */}
          <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-border/80 bg-secondary/60 px-2.5 py-1 text-[11px] font-medium text-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500"></span>
            </span>
            <span>Live Sync</span>
          </div>

          {/* Notifications button */}
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex size-8.5 items-center justify-center rounded-lg border border-border/70 text-foreground transition-colors hover:bg-muted"
          >
            <Bell className="size-4" />
            <span className="absolute -right-0.5 -top-0.5 flex size-2 rounded-full bg-gold" />
          </button>

          {/* User profile avatar pill */}
          <div className="hidden sm:flex items-center gap-2 rounded-lg border border-border/70 bg-card px-2 py-1 shadow-2xs">
            <div className="flex size-6.5 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              NK
            </div>
            <div className="hidden xl:block text-left text-xs leading-tight">
              <p className="font-semibold text-foreground">Manager</p>
              <p className="text-[10px] text-muted-foreground">Admin Portal</p>
            </div>
          </div>

          {/* Logout Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            disabled={loggingOut}
            className="border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-all gap-1.5 h-8.5 px-3 font-medium text-xs shadow-2xs"
            title="Log out of Dashboard"
          >
            <LogOut className="size-3.5" />
            <span>{loggingOut ? 'Logging out...' : 'Logout'}</span>
          </Button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="flex size-8.5 items-center justify-center rounded-lg border border-border md:hidden text-foreground hover:bg-muted"
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation collapse */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background p-4 md:hidden space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-border text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-primary" /> Logged in as Admin
            </span>
            <span className="text-[11px] text-emerald-600 font-medium">● Connected</span>
          </div>

          <div className="py-1">
            <BranchSwitcher showAllOption={true} className="w-full" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-secondary py-2 text-xs font-semibold text-primary"
            >
              Dashboard
            </Link>
            <Link
              href="/pos"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-primary/10 border border-primary/20 py-2 text-xs font-bold text-primary"
            >
              <CreditCard className="size-3.5" /> POS
            </Link>
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-border py-2 text-xs font-medium text-foreground hover:bg-muted"
            >
              <Store className="size-3.5" /> Store
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
