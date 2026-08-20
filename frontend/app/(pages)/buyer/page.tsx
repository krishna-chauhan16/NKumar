'use client'

import { useState, useEffect } from 'react'
import {
  Coins,
  Crown,
  Heart,
  MapPin,
  Package,
  ShoppingBag,
  Sparkles,
  Store,
  User,
  Wrench,
  ArrowRight,
  Truck,
  CheckCircle2,
} from 'lucide-react'
import { BuyerHeader } from '@/components/buyer/buyer-header'
import { BuyerOrders } from '@/components/buyer/buyer-orders'
import { BuyerWishlist } from '@/components/buyer/buyer-wishlist'
import { BuyerAddresses } from '@/components/buyer/buyer-addresses'
import { BuyerCustomInquiry } from '@/components/buyer/buyer-custom-inquiry'
import { BuyerProfile } from '@/components/buyer/buyer-profile'
import {
  AuthUser,
  DEMO_BUYER,
  getActiveUser,
  getBuyerOrders,
  getCustomInquiries,
} from '@/lib/auth-store'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function BuyerDashboardPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'wishlist' | 'custom' | 'addresses' | 'profile'>('overview')
  const [user, setUser] = useState<AuthUser>(getActiveUser() || DEMO_BUYER)

  useEffect(() => {
    const u = getActiveUser() || DEMO_BUYER
    setUser(u)
  }, [])

  const orders = getBuyerOrders()
  const inquiries = getCustomInquiries()
  const activeOrdersCount = orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled').length

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Buyer Navigation Header */}
      <BuyerHeader activeTab={activeTab} onSelectTab={(t: any) => setActiveTab(t)} />

      <div className="mx-auto max-w-7xl w-full px-4 py-6 sm:py-8 space-y-6">
        {/* Mobile Tab Scroller */}
        <div className="flex lg:hidden items-center gap-1.5 overflow-x-auto pb-2 border-b border-border scrollbar-none">
          {[
            { id: 'overview', label: 'Overview', icon: Sparkles },
            { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
            { id: 'wishlist', label: 'Wishlist', icon: Heart },
            { id: 'custom', label: 'Custom Bags', icon: Wrench },
            { id: 'addresses', label: 'Addresses', icon: MapPin },
            { id: 'profile', label: 'Profile', icon: User },
          ].map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-primary text-primary-foreground shadow-2xs'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                <Icon className="size-3.5" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* ══════════════════════════════════════════════
            TAB 1: OVERVIEW
           ══════════════════════════════════════════════ */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Welcome Banner */}
            <div className="rounded-3xl border border-primary/20 bg-linear-to-r from-primary/10 via-primary/5 to-transparent p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-bold text-gold-foreground uppercase tracking-wider">
                    {user.membershipTier || 'Gold'} Tier
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Nadiad Showroom Member
                  </span>
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                  Namaste, {user.firstname || 'Jignesh'}!
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                  Track your bag orders, manage doorstep delivery addresses, check warranty on N. Kumar handcrafted bags, or request custom bulk manufacturing.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Button
                  size="sm"
                  onClick={() => setActiveTab('orders')}
                  className="bg-primary text-primary-foreground text-xs font-semibold gap-1.5"
                >
                  <Package className="size-3.5" />
                  Track Orders
                </Button>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center h-9 px-4 rounded-lg border border-border bg-card text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
                >
                  <Store className="size-3.5 mr-1 text-primary" />
                  Browse Bags
                </Link>
              </div>
            </div>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div
                onClick={() => setActiveTab('orders')}
                className="rounded-2xl border border-border bg-card p-4 sm:p-5 cursor-pointer hover:border-primary/40 transition-all shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">Active Deliveries</span>
                  <div className="flex size-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Truck className="size-4" />
                  </div>
                </div>
                <div className="text-2xl font-bold font-serif text-foreground">
                  {activeOrdersCount}
                </div>
                <span className="text-[11px] text-emerald-600 font-medium block">
                  {orders[0] ? `Latest: ${orders[0].status}` : 'No active orders'}
                </span>
              </div>

              <div
                onClick={() => setActiveTab('wishlist')}
                className="rounded-2xl border border-border bg-card p-4 sm:p-5 cursor-pointer hover:border-primary/40 transition-all shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">Saved Wishlist</span>
                  <div className="flex size-8 items-center justify-center rounded-xl bg-rose-500/10 text-rose-500">
                    <Heart className="size-4" />
                  </div>
                </div>
                <div className="text-2xl font-bold font-serif text-foreground">
                  4 Items
                </div>
                <span className="text-[11px] text-muted-foreground block">
                  VIP, N. Kumar Leather
                </span>
              </div>

              <div
                onClick={() => setActiveTab('profile')}
                className="rounded-2xl border border-border bg-card p-4 sm:p-5 cursor-pointer hover:border-primary/40 transition-all shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">Reward Coins</span>
                  <div className="flex size-8 items-center justify-center rounded-xl bg-gold/15 text-gold-foreground">
                    <Coins className="size-4 text-gold" />
                  </div>
                </div>
                <div className="text-2xl font-bold font-serif text-foreground">
                  {user.rewardPoints || 340}
                </div>
                <span className="text-[11px] text-muted-foreground block">
                  ₹{user.rewardPoints || 340} instant discount
                </span>
              </div>

              <div
                onClick={() => setActiveTab('custom')}
                className="rounded-2xl border border-border bg-card p-4 sm:p-5 cursor-pointer hover:border-primary/40 transition-all shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">Custom Inquiries</span>
                  <div className="flex size-8 items-center justify-center rounded-xl bg-gold/15 text-gold-foreground">
                    <Wrench className="size-4 text-gold" />
                  </div>
                </div>
                <div className="text-2xl font-bold font-serif text-foreground">
                  {inquiries.length}
                </div>
                <span className="text-[11px] text-emerald-600 font-medium block">
                  Workshop direct quote
                </span>
              </div>
            </div>

            {/* Quick Action Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Orders Snippet */}
              <div className="rounded-2xl border border-border bg-card p-5 space-y-4 shadow-xs">
                <div className="flex items-center justify-between pb-2 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Package className="size-4 text-primary" />
                    <h3 className="font-serif font-bold text-sm text-foreground">Recent Order Status</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    View All Orders →
                  </button>
                </div>

                {orders[0] && (
                  <div className="rounded-xl border border-border/70 bg-secondary/20 p-4 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-foreground">{orders[0].orderNumber}</span>
                      <span className="rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-[10px] font-bold">
                        {orders[0].status}
                      </span>
                    </div>

                    <div className="text-muted-foreground text-[11px]">
                      {orders[0].items.map((i) => i.name).join(', ')}
                    </div>

                    <div className="pt-2 border-t border-border flex items-center justify-between text-[11px]">
                      <span>Est. Delivery: <strong>{orders[0].estimatedDelivery}</strong></span>
                      <span className="font-bold text-foreground">₹{orders[0].totalAmount.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Custom Manufacturing CTA */}
              <div className="rounded-2xl border border-gold/40 bg-linear-to-br from-gold/15 to-gold/5 p-5 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-gold-foreground font-bold font-serif text-sm">
                    <Wrench className="size-4 text-gold" />
                    <span>In-House Bag Manufacturing (Nadiad Workshop)</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                    Have an institute, school, college, or company? Order custom manufactured bags with your logo, custom pockets, and reinforced stitching directly from our Nadiad facility.
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-foreground">Minimum order: 25 units</span>
                  <Button
                    size="sm"
                    onClick={() => setActiveTab('custom')}
                    className="h-8 text-xs font-semibold bg-gold text-gold-foreground hover:bg-gold/90"
                  >
                    Request Quote →
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════
            TAB 2: ORDERS & TRACKING
           ══════════════════════════════════════════════ */}
        {activeTab === 'orders' && <BuyerOrders />}

        {/* ══════════════════════════════════════════════
            TAB 3: WISHLIST
           ══════════════════════════════════════════════ */}
        {activeTab === 'wishlist' && <BuyerWishlist />}

        {/* ══════════════════════════════════════════════
            TAB 4: CUSTOM MANUFACTURING INQUIRIES
           ══════════════════════════════════════════════ */}
        {activeTab === 'custom' && <BuyerCustomInquiry />}

        {/* ══════════════════════════════════════════════
            TAB 5: ADDRESSES
           ══════════════════════════════════════════════ */}
        {activeTab === 'addresses' && <BuyerAddresses />}

        {/* ══════════════════════════════════════════════
            TAB 6: PROFILE
           ══════════════════════════════════════════════ */}
        {activeTab === 'profile' && <BuyerProfile />}
      </div>
    </div>
  )
}
