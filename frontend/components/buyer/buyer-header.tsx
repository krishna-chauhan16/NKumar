'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Coins,
  Crown,
  Heart,
  LogOut,
  MapPin,
  Menu,
  Package,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  User,
  Wrench,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
  AuthUser,
  DEMO_BUYER,
  getActiveUser,
  logoutActiveUser,
} from '@/lib/auth-store'
import { toast } from 'sonner'
import { useCart } from '@/components/store/cart-context'

export function BuyerHeader({
  activeTab,
  onSelectTab,
}: {
  activeTab?: string
  onSelectTab?: (tab: string) => void
}) {
  const router = useRouter()
  const { count, openCart } = useCart()
  const [user, setUser] = useState<AuthUser | null>(null)

  useEffect(() => {
    const u = getActiveUser() || DEMO_BUYER
    setUser(u)
  }, [])

  const handleLogout = () => {
    logoutActiveUser()
    toast.success('Logged out successfully')
    router.push('/')
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      {/* Top micro bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1.5 text-xs">
          <div className="flex items-center gap-2 truncate">
            <span className="flex items-center gap-1 font-semibold text-gold">
              <Crown className="size-3.5" />
              {user?.membershipTier || 'Gold'} Member
            </span>
            <span className="hidden sm:inline opacity-70">·</span>
            <span className="hidden sm:inline truncate">
              Nadiad Nexus-1 Showroom & Workshop Direct
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0 text-[11px]">
            <span className="flex items-center gap-1 font-mono font-bold text-gold">
              <Coins className="size-3.5" />
              {user?.rewardPoints || 340} NK Coins
            </span>
            <span className="opacity-50">|</span>
            <Link
              href="/"
              className="hover:text-gold transition-colors flex items-center gap-1"
            >
              <Store className="size-3" /> Back to Store
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        {/* Left: Brand + Greeting */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-9 sm:size-10 items-center justify-center rounded-xl bg-primary font-serif text-base sm:text-lg font-bold text-primary-foreground shadow-xs">
              NK
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-base sm:text-lg font-bold text-foreground">
                N Kumar
              </span>
              <span className="text-[10px] font-semibold text-accent uppercase tracking-widest">
                Buyer Account Portal
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-2 ml-4 pl-4 border-l border-border">
            <span className="text-xs text-muted-foreground">Namaste,</span>
            <span className="text-xs font-bold text-foreground">
              {user?.name || user?.firstname || 'Valued Customer'}
            </span>
          </div>
        </div>

        {/* Center: Quick navigation pill */}
        <nav className="hidden lg:flex items-center gap-1 bg-secondary/50 p-1 rounded-full border border-border text-xs">
          {[
            { id: 'orders', label: 'My Orders & Tracking', icon: Package },
            { id: 'wishlist', label: 'Wishlist', icon: Heart },
            { id: 'custom', label: 'Custom Workshop Orders', icon: Wrench },
            { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
            { id: 'profile', label: 'Profile', icon: User },
          ].map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab?.(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-primary text-primary-foreground font-semibold shadow-2xs'
                    : 'text-muted-foreground hover:text-foreground hover:bg-background'
                }`}
              >
                <Icon className="size-3.5" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Right: Cart & Logout Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary transition-colors"
          >
            <Store className="size-3.5 text-primary" />
            <span>Shop More</span>
          </Link>

          <button
            type="button"
            onClick={openCart}
            className="relative flex size-9 items-center justify-center rounded-lg border border-border/80 bg-background text-foreground hover:bg-secondary transition-colors cursor-pointer"
            aria-label="Open cart"
          >
            <ShoppingBag className="size-4.5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex size-4.5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-gold-foreground">
                {count}
              </span>
            )}
          </button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="h-9 px-2.5 text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/10 gap-1.5"
            title="Log Out"
          >
            <LogOut className="size-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
