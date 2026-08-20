'use client'

import { useState } from 'react'
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Download,
  IndianRupee,
  Package,
  PackageCheck,
  Plus,
  RefreshCcw,
  ShoppingBag,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AddProductModal, type BagProductInput } from '@/components/dashboard/add-product-modal'
import { MasterCatalogModal } from '@/components/dashboard/master-catalog-modal'
import { Database } from 'lucide-react'

export default function Dashboard() {
  const [dateRange, setDateRange] = useState('Aug 2026')
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [masterModalOpen, setMasterModalOpen] = useState(false)

  return (
    <div className="space-y-6">
      {/* ── Page Header / Welcome ── */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Store Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            Real-time analytics, inventory levels, and order operations.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMasterModalOpen(true)}
            className="h-9 gap-1.5 text-xs border-primary/30 text-primary hover:bg-primary/10 cursor-pointer font-medium"
          >
            <Database className="size-3.5" />
            Master Management Center
          </Button>
          <Button variant="outline" size="sm" className="h-9 gap-1.5 text-xs">
            <Download className="size-3.5" />
            Export Inventory
          </Button>
          <Button
            size="sm"
            onClick={() => setAddModalOpen(true)}
            className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer shadow-xs"
          >
            <Plus className="size-3.5" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Add Product Modal */}
      <AddProductModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
      />

      {/* Master Management Center Modal */}
      <MasterCatalogModal
        open={masterModalOpen}
        onClose={() => setMasterModalOpen(false)}
        onSelectMaster={() => {
          setMasterModalOpen(false)
          setAddModalOpen(true)
        }}
      />

      {/* ── Metric Stats Cards ── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: IndianRupee,
            color: 'text-gold',
            bg: 'bg-gold/10',
            label: 'Total Revenue',
            value: '₹4,28,500',
            sub: '+12.4% vs last month',
            up: true,
          },
          {
            icon: ShoppingCart,
            color: 'text-emerald-600',
            bg: 'bg-emerald-500/10',
            label: 'Total Orders',
            value: '1,284',
            sub: '+8.1% vs last month',
            up: true,
          },
          {
            icon: Users,
            color: 'text-amber-600',
            bg: 'bg-amber-500/10',
            label: 'Active Customers',
            value: '3,670',
            sub: '+5.3% new signups',
            up: true,
          },
          {
            icon: RefreshCcw,
            color: 'text-destructive',
            bg: 'bg-destructive/10',
            label: 'Return Requests',
            value: '38',
            sub: '+2 from last week',
            up: false,
          },
        ].map((s) => {
          const Icon = s.icon
          return (
            <div
              key={s.label}
              className="rounded-2xl border border-border bg-card p-5 shadow-2xs transition-shadow hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  {s.label}
                </span>
                <div className={`flex size-9 items-center justify-center rounded-xl ${s.bg} ${s.color}`}>
                  <Icon className="size-4.5" />
                </div>
              </div>
              <div className="mt-3 text-2xl font-bold tracking-tight text-foreground font-serif">
                {s.value}
              </div>
              <div className="mt-2 flex items-center gap-1.5 text-xs">
                {s.up ? (
                  <span className="flex items-center font-medium text-emerald-600">
                    <ArrowUpRight className="size-3.5" /> {s.sub}
                  </span>
                ) : (
                  <span className="flex items-center font-medium text-destructive">
                    <ArrowDownRight className="size-3.5" /> {s.sub}
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* ── Sales Chart + Top Selling Products ── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Sales Chart Bar Visual */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-2xs lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Revenue & Sales Performance
              </h2>
              <p className="text-xs text-muted-foreground">Monthly gross sales overview (2026)</p>
            </div>
            <span className="rounded-lg bg-secondary px-2.5 py-1 text-xs font-medium text-primary">
              {dateRange}
            </span>
          </div>

          {/* Bar chart visualization */}
          <div className="flex items-end gap-3 sm:gap-6 h-48 pt-4 pb-2">
            {[
              { month: 'Feb', pct: 45, val: '₹2.1L' },
              { month: 'Mar', pct: 60, val: '₹2.8L' },
              { month: 'Apr', pct: 50, val: '₹2.4L' },
              { month: 'May', pct: 72, val: '₹3.4L' },
              { month: 'Jun', pct: 55, val: '₹2.6L' },
              { month: 'Jul', pct: 80, val: '₹3.8L' },
              { month: 'Aug', pct: 95, val: '₹4.3L', active: true },
            ].map((b) => (
              <div
                key={b.month}
                className="flex flex-1 flex-col items-center justify-end h-full gap-2 group"
              >
                <div className="text-[10px] font-semibold text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  {b.val}
                </div>
                <div
                  style={{ height: `${b.pct}%` }}
                  className={`w-full max-w-[42px] rounded-t-lg transition-all ${
                    b.active
                      ? 'bg-primary shadow-sm'
                      : 'bg-primary/20 hover:bg-primary/35'
                  }`}
                />
                <span className={`text-xs font-medium ${b.active ? 'text-foreground font-bold' : 'text-muted-foreground'}`}>
                  {b.month}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Selling Products */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-foreground">
              Top Products
            </h2>
            <span className="text-xs font-medium text-accent hover:underline cursor-pointer">
              View All
            </span>
          </div>
          <div className="space-y-3.5">
            {[
              {
                emoji: '👜',
                name: 'Leather Tote',
                cat: 'Handbags',
                price: '₹3,499',
                sold: '284 sold',
              },
              {
                emoji: '🎒',
                name: 'Canvas Backpack',
                cat: 'Backpacks',
                price: '₹1,999',
                sold: '210 sold',
              },
              {
                emoji: '👝',
                name: 'Mini Sling',
                cat: 'Sling Bags',
                price: '₹999',
                sold: '178 sold',
              },
              {
                emoji: '💼',
                name: 'Office Briefcase',
                cat: 'Formal',
                price: '₹4,799',
                sold: '96 sold',
              },
            ].map((p) => (
              <div
                key={p.name}
                className="flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-secondary/30 p-2.5 transition-colors hover:bg-secondary/60"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-card text-lg shadow-2xs border border-border/60">
                    {p.emoji}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-foreground">
                      {p.name}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {p.cat}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-foreground">
                    {p.price}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    {p.sold}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Recent Orders Table ── */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-2xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Recent Orders
            </h2>
            <p className="text-xs text-muted-foreground">Direct customer bookings and shipments</p>
          </div>
          <Button variant="ghost" size="sm" className="text-xs text-accent">
            View All Orders
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-3 px-2 font-medium">Order ID</th>
                <th className="py-3 px-2 font-medium">Customer</th>
                <th className="py-3 px-2 font-medium">Product</th>
                <th className="py-3 px-2 font-medium">Date</th>
                <th className="py-3 px-2 font-medium">Amount</th>
                <th className="py-3 px-2 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {[
                {
                  id: '#BS-1042',
                  customer: 'Priya Mehta',
                  product: 'Leather Tote',
                  date: '19 Aug 2026',
                  amount: '₹3,499',
                  status: 'Delivered',
                  badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
                },
                {
                  id: '#BS-1041',
                  customer: 'Rahul Shah',
                  product: 'Canvas Backpack',
                  date: '19 Aug 2026',
                  amount: '₹1,999',
                  status: 'Shipped',
                  badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
                },
                {
                  id: '#BS-1040',
                  customer: 'Ananya Patel',
                  product: 'Mini Sling',
                  date: '18 Aug 2026',
                  amount: '₹999',
                  status: 'Delivered',
                  badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
                },
                {
                  id: '#BS-1039',
                  customer: 'Dev Krishnan',
                  product: 'Office Briefcase',
                  date: '18 Aug 2026',
                  amount: '₹4,799',
                  status: 'Processing',
                  badge: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
                },
                {
                  id: '#BS-1038',
                  customer: 'Sneha Joshi',
                  product: 'Leather Tote',
                  date: '17 Aug 2026',
                  amount: '₹3,499',
                  status: 'Returned',
                  badge: 'bg-destructive/10 text-destructive',
                },
              ].map((o) => (
                <tr key={o.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="py-3.5 px-2 font-mono font-semibold text-primary">
                    {o.id}
                  </td>
                  <td className="py-3.5 px-2 font-medium text-foreground">
                    {o.customer}
                  </td>
                  <td className="py-3.5 px-2 text-muted-foreground">
                    {o.product}
                  </td>
                  <td className="py-3.5 px-2 text-muted-foreground">
                    {o.date}
                  </td>
                  <td className="py-3.5 px-2 font-semibold text-foreground">
                    {o.amount}
                  </td>
                  <td className="py-3.5 px-2 text-right">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${o.badge}`}>
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Inventory Snapshot & Recent Notifications ── */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Inventory */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-2xs">
          <h2 className="text-base font-semibold text-foreground mb-4">
            Inventory Snapshot
          </h2>
          <div className="space-y-3">
            {[
              {
                icon: Package,
                color: 'text-primary bg-primary/10',
                label: 'Total SKUs Active',
                val: '142 variants',
              },
              {
                icon: AlertTriangle,
                color: 'text-destructive bg-destructive/10',
                label: 'Low Stock Alert',
                val: '11 items remaining',
              },
              {
                icon: Clock,
                color: 'text-amber-600 bg-amber-500/10',
                label: 'Pending Factory Restock',
                val: '4 purchase orders',
              },
              {
                icon: CheckCircle2,
                color: 'text-emerald-600 bg-emerald-500/10',
                label: 'Healthy Stock Level',
                val: '127 products ready',
              },
            ].map((m) => {
              const Icon = m.icon
              return (
                <div
                  key={m.label}
                  className="flex items-center justify-between border-b border-border/50 py-2.5 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex size-8 items-center justify-center rounded-lg ${m.color}`}>
                      <Icon className="size-4" />
                    </div>
                    <span className="text-xs text-foreground font-medium">
                      {m.label}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {m.val}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* System Activity & Notifications */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-2xs">
          <h2 className="text-base font-semibold text-foreground mb-4">
            Recent System Activity
          </h2>
          <div className="space-y-3">
            {[
              {
                dot: 'bg-destructive',
                text: 'Mini Sling is low on stock — only 5 units left in warehouse.',
                time: '10 min ago',
              },
              {
                dot: 'bg-emerald-500',
                text: 'Order #BS-1042 delivered to Priya Mehta via BlueDart.',
                time: '1 hr ago',
              },
              {
                dot: 'bg-amber-500',
                text: 'Return requested for #BS-1038 (Leather Tote) — Quality check queued.',
                time: '3 hrs ago',
              },
              {
                dot: 'bg-primary',
                text: '38 new customers registered on storefront today.',
                time: 'Today, 9:00 AM',
              },
            ].map((n, i) => (
              <div
                key={i}
                className="flex items-start gap-3 border-b border-border/50 py-2.5 last:border-0"
              >
                <span className={`mt-1.5 size-2 rounded-full shrink-0 ${n.dot}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground leading-relaxed">
                    {n.text}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {n.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
