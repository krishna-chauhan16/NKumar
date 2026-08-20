'use client'

import Link from 'next/link'
import {
  ChevronDown,
  Menu,
  Phone,
  Search,
  ShoppingBag,
} from 'lucide-react'
import { useState } from 'react'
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

function categoryHref(name: string) {
  return `/category/${encodeURIComponent(name)}`
}

export function SiteHeader() {
  const { count, openCart } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

    const [open, setOpen] = useState(false);
    const [mode, setMode] = useState<"login" | "signup">("login");

    const openLogin = () => {
      setMode("login");
      setOpen(true);
    };

    const openSignup = () => {
      setMode("signup");
      setOpen(true);
    };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top announcement bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2 text-xs font-medium sm:text-sm">
          <span className="truncate">
            📍 101, Nadiad Nexus-1, Opp. McDonald's, College Road, Nadiad · Bag Manufacturer & Multibrand Showroom
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:+919998233335"
              className="hidden md:inline-flex items-center gap-1 font-semibold hover:text-gold transition-colors"
            >
              <Phone className="size-3.5" /> +91 99982 33335
            </a>
            <Link
              href="/dashboard"
              className="rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold text-gold-foreground hover:bg-gold/90 transition-colors"
            >
              Seller Dashboard
            </Link>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:gap-6">
          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-80">
              <SheetHeader className="border-b border-border">
                <SheetTitle className="font-serif text-lg">
                  Shop by Category
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col p-2">
                {categories.map((c) => (
                  <Link
                    key={c.name}
                    href={categoryHref(c.name)}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    {c.name}
                    <ChevronDown className="size-4 -rotate-90 text-muted-foreground" />
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary font-serif text-lg font-bold text-primary-foreground">
              NK
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-base font-bold text-foreground sm:text-lg">
                N Kumar
              </span>
              <span className="text-[10px] font-medium tracking-widest text-accent uppercase">
                The Bag Shop
              </span>
            </span>
          </Link>

          {/* Categories dropdown (desktop) */}
          <div className="group relative hidden lg:block">
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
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

          {/* Search */}
          <form
            className="relative hidden flex-1 md:block"
            action="/category/Backpacks"
          >
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              name="q"
              placeholder="Search for trolleys, backpacks, handbags..."
              className="h-10 w-full rounded-full border-border bg-secondary/60 pl-9"
              aria-label="Search products"
            />
          </form>

          {/* Actions */}
          <div className="ml-auto flex items-center gap-1 lg:ml-0">
            <Link
              href="/category/Backpacks"
              aria-label="Search"
              className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'md:hidden')}
            >
              <Search className="size-5" />
            </Link>
            <a
              href="tel:+919998233335"
              aria-label="Call N. Kumar The Bag Shop"
              className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'hidden sm:inline-flex')}
            >
              <Phone className="size-5" />
            </a>
            <button
              type="button"
              onClick={openCart}
              aria-label="Open cart"
              className="relative flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted"
            >
              <ShoppingBag className="size-5" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex min-w-4.5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-gold-foreground">
                  {count}
                </span>
              )}
            </button>
            <Button className="ml-1 hidden sm:inline-flex" size="lg">
              Shop Now
            </Button>

            <Button
              className="ml-1 hidden sm:inline-flex"
              size="lg"
              onClick={openLogin}
            >
              Log In
            </Button>

            <Button
              className="ml-1 hidden sm:inline-flex"
              size="lg"
              onClick={openSignup}
            >
              Sign Up
            </Button>
          </div>
        </div>
      </div>
      <AuthButtons mode={mode} open={open} setOpen={setOpen} />
    </header>
  )
}
