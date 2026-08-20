'use client'

import Link from 'next/link'
import {
  ChevronDown,
  ExternalLink,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  MessageCircle,
  Package,
  Phone,
  Search,
  ShoppingBag,
  Store,
  User,
  UserPlus,
  Wrench,
  X,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { categories } from '@/lib/products'
import { useCart } from './cart-context'
import { AuthButtons } from './auth'
import { AuthUser, getActiveUser, logoutActiveUser } from '@/lib/auth-store'
import { toast } from 'sonner'

function categoryHref(name: string) {
  return `/category/${encodeURIComponent(name)}`
}

export function SiteHeader() {
  const { count, openCart } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [user, setUser] = useState<AuthUser | null>(null)

  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login')

  useEffect(() => {
    const syncUser = () => setUser(getActiveUser())
    syncUser()

    window.addEventListener('auth_state_changed', syncUser)
    window.addEventListener('storage', syncUser)

    return () => {
      window.removeEventListener('auth_state_changed', syncUser)
      window.removeEventListener('storage', syncUser)
    }
  }, [open])

  const openLogin = () => {
    setMode('login')
    setOpen(true)
    setMobileOpen(false)
  }

  const openSignup = () => {
    setMode('signup')
    setOpen(true)
    setMobileOpen(false)
  }

  const handleLogout = () => {
    logoutActiveUser()
    setUser(null)
    toast.success('Logged out successfully')
  }

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top announcement bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 sm:px-4 py-2 text-xs font-medium">
          <span className="truncate text-[11px] sm:text-xs">
            📍 101 Nadiad Nexus-1, Opp. McDonald's, College Road · Bag Manufacturer & Showroom
          </span>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="tel:+919998233335"
              className="hidden md:inline-flex items-center gap-1 font-semibold hover:text-gold transition-colors text-xs"
            >
              <Phone className="size-3.5" /> +91 99982 33335
            </a>
            {user?.role === 'admin' ? (
              <Link
                href="/dashboard"
                className="rounded-full bg-gold px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold text-gold-foreground hover:bg-gold/90 transition-colors shadow-2xs"
              >
                Admin Panel
              </Link>
            ) : user ? (
              <Link
                href="/buyer"
                className="rounded-full bg-gold px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold text-gold-foreground hover:bg-gold/90 transition-colors shadow-2xs"
              >
                My Account
              </Link>
            ) : (
              <button
                type="button"
                onClick={openLogin}
                className="rounded-full bg-gold px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold text-gold-foreground hover:bg-gold/90 transition-colors shadow-2xs cursor-pointer"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 sm:px-4 py-2.5 sm:py-3 lg:gap-6">
          {/* Left: Mobile Menu Trigger + Logo */}
          <div className="flex items-center gap-2">
            {/* Mobile Sheet Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="lg:hidden size-9"
                    aria-label="Open menu"
                  />
                }
              >
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent side="left" className="w-[85vw] max-w-xs p-0 flex flex-col">
                {/* Mobile Drawer Header */}
                <div className="p-4 border-b border-border bg-secondary/30">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-primary font-serif text-base font-bold text-primary-foreground">
                      NK
                    </span>
                    <div className="flex flex-col leading-none">
                      <span className="font-serif text-base font-bold text-foreground">
                        N Kumar
                      </span>
                      <span className="text-[10px] font-medium tracking-widest text-accent uppercase">
                        The Bag Shop · Nadiad
                      </span>
                    </div>
                  </div>

                  {/* Logged in User Card or Login/Signup CTAs inside Drawer */}
                  {user ? (
                    <div className="mt-3.5 rounded-xl border border-primary/20 bg-card p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="flex size-7 items-center justify-center rounded-full bg-primary font-bold text-xs text-primary-foreground">
                            {user.firstname?.charAt(0) || 'U'}
                          </div>
                          <div>
                            <div className="font-bold text-xs text-foreground leading-none">
                              {user.name || user.firstname}
                            </div>
                            <div className="text-[10px] text-muted-foreground capitalize">
                              {user.role} Account
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="p-1 text-muted-foreground hover:text-destructive text-xs cursor-pointer"
                          title="Log Out"
                        >
                          <LogOut className="size-3.5" />
                        </button>
                      </div>

                      <Link
                        href={user.role === 'admin' ? '/dashboard' : '/buyer'}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-center gap-1.5 w-full h-8 rounded-lg bg-primary text-primary-foreground text-xs font-semibold"
                      >
                        {user.role === 'admin' ? (
                          <>
                            <LayoutDashboard className="size-3.5" /> Open Admin Panel
                          </>
                        ) : (
                          <>
                            <Package className="size-3.5" /> My Orders & Portal
                          </>
                        )}
                      </Link>
                    </div>
                  ) : (
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <Button
                        size="sm"
                        onClick={openLogin}
                        className="h-9 w-full bg-primary text-primary-foreground text-xs font-semibold gap-1.5"
                      >
                        <LogIn className="size-3.5" />
                        Log In
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={openSignup}
                        className="h-9 w-full border-primary/30 text-primary hover:bg-primary/10 text-xs font-semibold gap-1.5"
                      >
                        <UserPlus className="size-3.5" />
                        Sign Up
                      </Button>
                    </div>
                  )}
                </div>

                {/* Categories Navigation */}
                <div className="flex-1 overflow-y-auto p-3 space-y-1">
                  <div className="px-2 py-1 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                    Shop by Category
                  </div>
                  {categories.map((c) => (
                    <Link
                      key={c.name}
                      href={categoryHref(c.name)}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
                    >
                      <span>{c.name}</span>
                      <ChevronDown className="size-4 -rotate-90 text-muted-foreground" />
                    </Link>
                  ))}
                </div>

                {/* Mobile Drawer Bottom Quick Links */}
                <div className="p-3 border-t border-border bg-secondary/20 space-y-2">
                  {user?.role === 'admin' && (
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl bg-gold/15 border border-gold/30 px-3 py-2 text-xs font-bold text-gold-foreground"
                    >
                      <span className="flex items-center gap-1.5">
                        <LayoutDashboard className="size-4" />
                        Seller Operations Dashboard
                      </span>
                      <ExternalLink className="size-3 opacity-70" />
                    </Link>
                  )}

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <a
                      href="tel:+919998233335"
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-border bg-background py-2 text-[11px] font-medium text-foreground hover:bg-secondary transition-colors"
                    >
                      <Phone className="size-3.5 text-primary" />
                      Call Store
                    </a>
                    <a
                      href="https://wa.me/919998233335?text=Hello%20N.Kumar%20The%20Bag%20Shop%20Nadiad"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 text-white py-2 text-[11px] font-medium hover:bg-emerald-500 transition-colors"
                    >
                      <MessageCircle className="size-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            {/* Brand Logo */}
            <Link href="/" className="flex shrink-0 items-center gap-2">
              <span className="flex size-9 sm:size-10 items-center justify-center rounded-xl bg-primary font-serif text-base sm:text-lg font-bold text-primary-foreground shadow-xs">
                NK
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-base font-bold text-foreground sm:text-lg">
                  N Kumar
                </span>
                <span className="text-[9px] sm:text-[10px] font-medium tracking-widest text-accent uppercase">
                  The Bag Shop
                </span>
              </span>
            </Link>
          </div>

          {/* Categories dropdown (desktop) */}
          <div className="group relative hidden lg:block">
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted cursor-pointer"
            >
              Categories
              <ChevronDown className="size-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-0 top-full z-50 w-64 translate-y-1 rounded-2xl border border-border bg-popover p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              {categories.map((c) => (
                <Link
                  key={c.name}
                  href={categoryHref(c.name)}
                  className="flex flex-col rounded-lg px-3 py-2 transition-colors hover:bg-muted"
                >
                  <span className="text-sm font-medium text-foreground">
                    {c.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {c.blurb}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Search bar (desktop) */}
          <form
            className="relative hidden flex-1 md:block max-w-md mx-2"
            action="/category/Backpacks"
          >
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              name="q"
              placeholder="Search trolleys, backpacks, handbags..."
              className="h-9.5 w-full rounded-full border-border bg-secondary/60 pl-9 text-xs"
              aria-label="Search products"
            />
          </form>

          {/* Right Actions: Mobile & Desktop Buttons */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {/* Search Icon (Mobile) */}
            <Link
              href="/category/Backpacks"
              aria-label="Search"
              className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'size-9 md:hidden')}
            >
              <Search className="size-4.5" />
            </Link>

            {/* Quick Call Icon (Mobile & Tablet) */}
            <a
              href="tel:+919998233335"
              aria-label="Call N. Kumar The Bag Shop"
              className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'size-9 hidden sm:inline-flex')}
            >
              <Phone className="size-4.5" />
            </a>

            {/* Cart Button */}
            <button
              type="button"
              onClick={openCart}
              aria-label="Open cart"
              className="relative flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted cursor-pointer"
            >
              <ShoppingBag className="size-4.5 sm:size-5" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex min-w-4.5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-gold-foreground shadow-xs">
                  {count}
                </span>
              )}
            </button>

            {/* User Account / Auth Actions */}
            {user ? (
              <div className="flex items-center gap-1.5">
                <Link
                  href={user.role === 'admin' ? '/dashboard' : '/buyer'}
                  className="flex items-center gap-1.5 h-8.5 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-semibold shadow-xs"
                >
                  <User className="size-3.5" />
                  <span>{user.firstname || (user.role === 'admin' ? 'Admin' : 'Account')}</span>
                </Link>

                <Button
                  variant="ghost"
                  size="xs"
                  onClick={handleLogout}
                  className="hidden sm:inline-flex h-8.5 text-xs text-muted-foreground hover:text-destructive cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="size-3.5" />
                </Button>
              </div>
            ) : (
              <>
                {/* Mobile Header Quick Auth Button */}
                <Button
                  variant="outline"
                  size="xs"
                  onClick={openLogin}
                  className="h-8 px-2 text-xs font-semibold sm:hidden gap-1 border-primary/30 text-primary hover:bg-primary/10"
                >
                  <User className="size-3.5" />
                  <span>Login</span>
                </Button>

                {/* Desktop Auth Buttons */}
                <Button
                  className="ml-1 hidden sm:inline-flex h-9 text-xs font-medium"
                  size="sm"
                  onClick={openLogin}
                >
                  Log In
                </Button>

                <Button
                  variant="outline"
                  className="hidden sm:inline-flex h-9 text-xs font-medium border-primary/30 text-primary hover:bg-primary/10"
                  size="sm"
                  onClick={openSignup}
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      <AuthButtons mode={mode} open={open} setOpen={setOpen} setMode={setMode} />
    </header>
  )
}
