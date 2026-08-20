'use client'

import { useState, useEffect } from 'react'
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowRightLeft,
  ArrowUpRight,
  Barcode,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  Database,
  Download,
  Eye,
  FileText,
  Globe,
  IndianRupee,
  Lock,
  Package,
  PackageCheck,
  Plus,
  Printer,
  Receipt,
  RefreshCcw,
  Search,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AddProductModal } from '@/components/dashboard/add-product-modal'
import { MasterCatalogModal } from '@/components/dashboard/master-catalog-modal'
import { BranchStockManager } from '@/components/pos/branch-stock-manager'
import { PosTerminal } from '@/components/pos/pos-terminal'
import { PosInvoiceModal } from '@/components/pos/pos-invoice-modal'
import { BarcodeLabelsModal } from '@/components/pos/barcode-labels-modal'
import { StockTransferModal } from '@/components/pos/stock-transfer-modal'
import { AddOfflineProductModal } from '@/components/pos/add-offline-product-modal'
import { ManageBranchesModal } from '@/components/pos/manage-branches-modal'
import { PosOrder, getPosOrders, getActiveBranch, getBranchDetails, BRANCHES } from '@/lib/pos-store'
import { getActiveUser, isMasterAdmin, getUserBranch } from '@/lib/auth-store'
import Link from 'next/link'

export default function Dashboard() {
  // Top-Level Mode: 'offline' vs 'online'
  const [activeMode, setActiveMode] = useState<'offline' | 'online'>('offline')

  // Offline sub-tabs
  const [offlineTab, setOfflineTab] = useState<'pos' | 'stocks' | 'invoices'>('pos')

  // Modals
  const [addOnlineModalOpen, setAddOnlineModalOpen] = useState(false)
  const [addOfflineModalOpen, setAddOfflineModalOpen] = useState(false)
  const [masterModalOpen, setMasterModalOpen] = useState(false)
  const [barcodeModalOpen, setBarcodeModalOpen] = useState(false)
  const [transferModalOpen, setTransferModalOpen] = useState(false)
  const [manageBranchesModalOpen, setManageBranchesModalOpen] = useState(false)

  // Auth User & Branch Isolation
  const [userAssignedBranch, setUserAssignedBranch] = useState<string | null>(null)
  const [isSuper, setIsSuper] = useState<boolean>(true)

  // POS Orders
  const [posOrders, setPosOrders] = useState<PosOrder[]>([])
  const [selectedInvoice, setSelectedInvoice] = useState<PosOrder | null>(null)
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false)
  const [invoiceSearch, setInvoiceSearch] = useState('')

  const reloadOrders = () => {
    const allOrders = getPosOrders()
    const user = getActiveUser()
    const assigned = getUserBranch(user)
    const superAdmin = isMasterAdmin(user)

    setUserAssignedBranch(assigned)
    setIsSuper(superAdmin)

    if (assigned && !superAdmin) {
      // Strictly filter to assigned branch only
      setPosOrders(allOrders.filter((o) => o.branchId === assigned))
    } else {
      setPosOrders(allOrders)
    }
  }

  useEffect(() => {
    reloadOrders()
    window.addEventListener('nkumar_pos_orders_updated', reloadOrders)
    window.addEventListener('auth_state_changed', reloadOrders)
    return () => {
      window.removeEventListener('nkumar_pos_orders_updated', reloadOrders)
      window.removeEventListener('auth_state_changed', reloadOrders)
    }
  }, [])

  const filteredInvoices = posOrders.filter(
    (o) =>
      o.invoiceNumber.toLowerCase().includes(invoiceSearch.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(invoiceSearch.toLowerCase()) ||
      o.customer.phone.includes(invoiceSearch)
  )

  const totalPosRevenue = posOrders.reduce((sum, o) => sum + o.grandTotal, 0)
  const currentBranchObj = getBranchDetails(userAssignedBranch || 'B1')

  return (
    <div className="space-y-6 font-sans">
      {/* ── 1. TOP MAIN 2-MODE SWITCHER (Offline Shop vs Online Website) ── */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-2xl border-2 border-border bg-card p-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              N. Kumar - The Bag Shop
            </h1>
            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${isSuper ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-secondary border-border text-foreground'}`}>
              {isSuper ? '👑 Master Admin (All Branches)' : `📍 ${currentBranchObj.name}`}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {isSuper
              ? 'Master Admin: You have full access to consolidate revenues and manage all branch locations.'
              : `Logged in as store staff for ${currentBranchObj.name}. Revenue and inventory are isolated to your branch.`}
          </p>
        </div>

        {/* 2-Mode Switcher */}
        {isSuper ? (
          <div className="flex items-center gap-1.5 rounded-xl border-2 border-primary/20 bg-secondary/60 p-1.5">
            <button
              type="button"
              onClick={() => setActiveMode('offline')}
              className={`
                flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all cursor-pointer shadow-xs
                ${
                  activeMode === 'offline'
                    ? 'bg-primary text-primary-foreground shadow-sm scale-102'
                    : 'text-muted-foreground hover:text-foreground'
                }
              `}
            >
              <Store className="size-4" />
              <span>1. Offline Stores & POS</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveMode('online')}
              className={`
                flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all cursor-pointer shadow-xs
                ${
                  activeMode === 'online'
                    ? 'bg-blue-600 text-white shadow-sm scale-102'
                    : 'text-muted-foreground hover:text-foreground'
                }
              `}
            >
              <Globe className="size-4" />
              <span>2. Online Web Store</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 rounded-xl border border-border bg-secondary/40 px-3 py-1.5 text-xs font-semibold text-muted-foreground">
            <Lock className="size-3.5 text-primary" />
            <span>Branch Counter Mode</span>
          </div>
        )}
      </div>

      {/* ════════════════════════════════════════════════════════════════
          MODE 1: 🏬 OFFLINE SHOWROOM & POS SECTION
      ════════════════════════════════════════════════════════════════ */}
      {activeMode === 'offline' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          {/* Staff Quick Action Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Card 1: Billing */}
            <div
              onClick={() => setOfflineTab('pos')}
              className={`
                group relative flex flex-col justify-between rounded-2xl border-2 p-4 shadow-sm transition-all cursor-pointer
                ${
                  offlineTab === 'pos'
                    ? 'border-primary bg-primary/10 scale-102 shadow-md'
                    : 'border-border bg-card hover:border-primary/50'
                }
              `}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold shadow-xs">
                  <CreditCard className="size-5" />
                </span>
                <span className="text-[10px] font-bold text-primary bg-primary/15 px-2 py-0.5 rounded-full">
                  Counter
                </span>
              </div>
              <div>
                <h3 className="font-bold text-foreground text-sm">POS Billing Counter</h3>
                <p className="text-[11px] text-muted-foreground mt-0.5">Quick barcode billing for walk-in buyers</p>
              </div>
            </div>

            {/* Card 2: Shop Inventory */}
            <div
              onClick={() => setOfflineTab('stocks')}
              className={`
                group relative flex flex-col justify-between rounded-2xl border-2 p-4 shadow-sm transition-all cursor-pointer
                ${
                  offlineTab === 'stocks'
                    ? 'border-emerald-600 bg-emerald-500/10 scale-102 shadow-md'
                    : 'border-border bg-card hover:border-emerald-500/50'
                }
              `}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold shadow-xs">
                  <Store className="size-5" />
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-500/15 px-2 py-0.5 rounded-full">
                  Stock
                </span>
              </div>
              <div>
                <h3 className="font-bold text-foreground text-sm">Shop Inventory</h3>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  {isSuper ? 'View quantities across all branches' : `In-stock bags at ${currentBranchObj.code}`}
                </p>
              </div>
            </div>

            {/* Card 3: Print Barcodes */}
            <div
              onClick={() => setBarcodeModalOpen(true)}
              className="group relative flex flex-col justify-between rounded-2xl border-2 border-border bg-card p-4 shadow-sm hover:border-gold hover:scale-102 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="flex size-10 items-center justify-center rounded-xl bg-gold text-white font-bold shadow-xs">
                  <Barcode className="size-5" />
                </span>
                <span className="text-[10px] font-bold text-gold-foreground bg-gold/15 px-2 py-0.5 rounded-full">
                  Stickers
                </span>
              </div>
              <div>
                <h3 className="font-bold text-foreground text-sm">Print Barcode Labels</h3>
                <p className="text-[11px] text-muted-foreground mt-0.5">Print barcode tags for bag hangtags</p>
              </div>
            </div>

            {/* Card 4: Transfer Bags (Admin Only) or Sales Report */}
            {isSuper ? (
              <div
                onClick={() => setTransferModalOpen(true)}
                className="group relative flex flex-col justify-between rounded-2xl border-2 border-border bg-card p-4 shadow-sm hover:border-purple-600 hover:scale-102 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-purple-600 text-white font-bold shadow-xs">
                    <ArrowRightLeft className="size-5" />
                  </span>
                  <span className="text-[10px] font-bold text-purple-700 bg-purple-500/15 px-2 py-0.5 rounded-full">
                    Admin
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-sm">Stock Transfer</h3>
                  <p className="text-[11px] text-muted-foreground mt-0.5">Move bags between Branch 1 and Branch 2</p>
                </div>
              </div>
            ) : (
              <div
                onClick={() => setOfflineTab('invoices')}
                className="group relative flex flex-col justify-between rounded-2xl border-2 border-border bg-card p-4 shadow-sm hover:border-primary/50 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-blue-600 text-white font-bold shadow-xs">
                    <Receipt className="size-5" />
                  </span>
                  <span className="text-[10px] font-bold text-blue-700 bg-blue-500/15 px-2 py-0.5 rounded-full">
                    Bills
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-sm">Branch Sales Bills</h3>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{posOrders.length} invoices recorded</p>
                </div>
              </div>
            )}
          </div>

          {/* Sub-Navigation Tabs for Offline Shop */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-border pb-1">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
              <button
                type="button"
                onClick={() => setOfflineTab('pos')}
                className={`
                  rounded-xl px-4 py-2.5 text-xs font-bold transition-all cursor-pointer whitespace-nowrap
                  ${offlineTab === 'pos' ? 'bg-primary text-primary-foreground shadow-xs' : 'text-muted-foreground hover:bg-secondary'}
                `}
              >
                ⚡ 1. POS Billing Terminal
              </button>
              <button
                type="button"
                onClick={() => setOfflineTab('stocks')}
                className={`
                  rounded-xl px-4 py-2.5 text-xs font-bold transition-all cursor-pointer whitespace-nowrap
                  ${offlineTab === 'stocks' ? 'bg-primary text-primary-foreground shadow-xs' : 'text-muted-foreground hover:bg-secondary'}
                `}
              >
                📦 2. Shop Inventory
              </button>
              <button
                type="button"
                onClick={() => setOfflineTab('invoices')}
                className={`
                  rounded-xl px-4 py-2.5 text-xs font-bold transition-all cursor-pointer whitespace-nowrap
                  ${offlineTab === 'invoices' ? 'bg-primary text-primary-foreground shadow-xs' : 'text-muted-foreground hover:bg-secondary'}
                `}
              >
                📜 3. Sales Invoices ({posOrders.length})
              </button>
            </div>

            <div className="flex items-center gap-2">
              {isSuper && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setManageBranchesModalOpen(true)}
                  className="h-9.5 gap-1.5 text-xs font-bold rounded-xl border-border hover:bg-secondary cursor-pointer"
                >
                  <Building2 className="size-3.5 text-primary" />
                  Manage Branches
                </Button>
              )}
              <Button
                size="sm"
                onClick={() => setAddOfflineModalOpen(true)}
                className="h-9.5 gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs cursor-pointer"
              >
                <Plus className="size-3.5" />
                Add Offline Bag
              </Button>
            </div>
          </div>

          {/* Offline Sub-Screens */}
          {offlineTab === 'pos' && <PosTerminal />}
          {offlineTab === 'stocks' && <BranchStockManager />}
          {offlineTab === 'invoices' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search by invoice number, customer name, or phone..."
                    value={invoiceSearch}
                    onChange={(e) => setInvoiceSearch(e.target.value)}
                    className="h-10 pl-10 text-xs font-medium"
                  />
                </div>
                <Button
                  onClick={() => setOfflineTab('pos')}
                  size="sm"
                  className="h-10 gap-1.5 bg-primary text-primary-foreground font-bold rounded-xl"
                >
                  <Plus className="size-4" /> Create New Bill
                </Button>
              </div>

              <div className="rounded-2xl border-2 border-border bg-card overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b-2 border-border bg-secondary/50 text-foreground font-bold text-xs">
                        <th className="py-3.5 px-3.5">Invoice #</th>
                        <th className="py-3.5 px-3">Date & Time</th>
                        {isSuper && <th className="py-3.5 px-3">Store Location</th>}
                        <th className="py-3.5 px-3">Customer Details</th>
                        <th className="py-3.5 px-3">Payment Mode</th>
                        <th className="py-3.5 px-3 text-right">Total Amount</th>
                        <th className="py-3.5 px-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/80">
                      {filteredInvoices.length === 0 ? (
                        <tr>
                          <td colSpan={isSuper ? 7 : 6} className="py-8 text-center text-muted-foreground text-xs font-semibold">
                            No offline invoices recorded for this location yet. Start billing from the POS Counter tab!
                          </td>
                        </tr>
                      ) : (
                        filteredInvoices.map((inv) => (
                          <tr key={inv.id} className="hover:bg-secondary/30 transition-colors">
                            <td className="py-3.5 px-3.5 font-mono font-bold text-primary text-sm">
                              {inv.invoiceNumber}
                            </td>
                            <td className="py-3.5 px-3 text-muted-foreground">
                              {new Date(inv.createdAt).toLocaleString('en-IN', {
                                dateStyle: 'short',
                                timeStyle: 'short',
                              })}
                            </td>
                            {isSuper && (
                              <td className="py-3.5 px-3">
                                <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-bold text-foreground">
                                  {inv.branchName.includes('Nexus-1') ? 'Nexus-1 Showroom' : 'Station Rd Outlet'}
                                </span>
                              </td>
                            )}
                            <td className="py-3.5 px-3">
                              <p className="font-bold text-foreground">{inv.customer.name}</p>
                              <p className="text-[11px] text-muted-foreground">{inv.customer.phone}</p>
                            </td>
                            <td className="py-3.5 px-3">
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 text-emerald-800 px-2.5 py-1 text-[11px] font-bold">
                                ● {inv.paymentMode}
                              </span>
                            </td>
                            <td className="py-3.5 px-3 text-right font-bold text-foreground text-sm font-serif">
                              ₹{inv.grandTotal.toLocaleString('en-IN')}
                            </td>
                            <td className="py-3.5 px-3.5 text-right">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedInvoice(inv)
                                  setInvoiceModalOpen(true)
                                }}
                                className="h-8 px-3 text-xs font-bold gap-1 rounded-lg border-border hover:bg-secondary cursor-pointer"
                              >
                                <Printer className="size-3.5" />
                                Print Invoice
                              </Button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════
          MODE 2: 🌐 ONLINE WEB STORE SECTION (ONLY ADMIN)
      ════════════════════════════════════════════════════════════════ */}
      {activeMode === 'online' && isSuper && (
        <div className="space-y-5 animate-in fade-in duration-150 font-sans">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-border pb-3">
            <div>
              <h2 className="text-lg font-bold font-serif text-foreground">
                Online E-Commerce & Storefront Management
              </h2>
              <p className="text-xs text-muted-foreground">
                Manage your live website catalog, customer orders, and home delivery tracking.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setMasterModalOpen(true)}
                className="h-9 text-xs font-bold rounded-xl border-border hover:bg-secondary cursor-pointer"
              >
                <Database className="size-3.5 mr-1" /> Master Catalog
              </Button>
              <Button
                size="sm"
                onClick={() => setAddOnlineModalOpen(true)}
                className="h-9 text-xs bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs cursor-pointer"
              >
                <Plus className="size-3.5 mr-1" /> Add Online Product
              </Button>
            </div>
          </div>

          {/* Online Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-2xl border-2 border-blue-500/20 bg-card p-4 sm:p-5 shadow-sm">
              <span className="text-xs font-bold text-muted-foreground">Website Orders Received</span>
              <p className="text-2xl font-bold text-blue-600 font-serif mt-2">1,284 Orders</p>
              <span className="text-xs text-emerald-600 font-bold mt-1 block">● E-Commerce Store Active</span>
            </div>
            <div className="rounded-2xl border-2 border-emerald-500/20 bg-card p-4 sm:p-5 shadow-sm">
              <span className="text-xs font-bold text-muted-foreground">Online Sales Revenue</span>
              <p className="text-2xl font-bold text-emerald-700 font-serif mt-2">₹4,28,500</p>
              <span className="text-xs text-muted-foreground mt-1 block">Via Razorpay / UPI / NetBanking</span>
            </div>
            <div className="rounded-2xl border-2 border-purple-500/20 bg-card p-4 sm:p-5 shadow-sm">
              <span className="text-xs font-bold text-muted-foreground">Registered Online Buyers</span>
              <p className="text-2xl font-bold text-purple-700 font-serif mt-2">3,670 Users</p>
              <span className="text-xs text-muted-foreground mt-1 block">Gujarat & Nationwide Delivery</span>
            </div>
          </div>

          {/* Quick link to live customer storefront */}
          <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-center gap-3">
              <Globe className="size-6 text-blue-600 shrink-0" />
              <div>
                <p className="font-bold text-foreground text-xs">Customer Facing Storefront</p>
                <p className="text-[11px] text-muted-foreground">Live URL where buyers view products, add to cart, and place orders.</p>
              </div>
            </div>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl shadow-xs self-stretch sm:self-auto justify-center"
            >
              Open Live Storefront →
            </Link>
          </div>

          {/* ── Online Catalog Table ── */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-foreground text-base">
                Published Online Products (E-Commerce Catalog)
              </h3>
            </div>

            <div className="rounded-2xl border-2 border-border bg-card overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[620px]">
                  <thead>
                    <tr className="border-b-2 border-border bg-secondary/50 text-foreground font-bold text-xs">
                      <th className="py-3 px-3.5">Product & SKU</th>
                      <th className="py-3 px-3">Category</th>
                      <th className="py-3 px-3 text-right">Selling Price</th>
                      <th className="py-3 px-3 text-center">Web Stock</th>
                      <th className="py-3 px-3 text-center">Storefront Status</th>
                      <th className="py-3 px-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/80">
                    {[
                      {
                        sku: 'NK-TR-55',
                        name: 'AeroLite 55cm Cabin Spinner Trolley',
                        category: 'Travel Bags & Trolleys',
                        price: 3499,
                        mrp: 4999,
                        stock: 24,
                        image: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=400&q=80',
                      },
                      {
                        sku: 'NK-BP-URBAN',
                        name: 'UrbanTech 15.6" Anti-Theft Laptop Backpack',
                        category: 'Laptop Backpacks',
                        price: 1799,
                        mrp: 2499,
                        stock: 45,
                        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80',
                      },
                      {
                        sku: 'NK-OF-01',
                        name: 'Presidential Leatherette Messenger Briefcase',
                        category: 'Office & Briefcase',
                        price: 2199,
                        mrp: 2799,
                        stock: 15,
                        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=80',
                      },
                    ].map((p, idx) => (
                      <tr key={idx} className="hover:bg-secondary/30 transition-colors">
                        <td className="py-3 px-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.image}
                              alt={p.name}
                              className="size-10 rounded-xl object-cover border border-border shrink-0"
                            />
                            <div>
                              <p className="font-bold text-foreground truncate max-w-[220px]">{p.name}</p>
                              <span className="font-mono text-[10px] font-bold text-blue-600 bg-blue-500/10 px-1.5 py-0.2 rounded">
                                {p.sku}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-muted-foreground">{p.category}</td>
                        <td className="py-3 px-3 text-right font-bold text-foreground text-sm font-serif">
                          ₹{p.price.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3 px-3 text-center">
                          <span className="font-bold text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded-full text-[11px]">
                            {p.stock} units
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 text-blue-700 border border-blue-500/30 px-2.5 py-0.5 text-[10px] font-bold">
                            <Globe className="size-3 text-blue-600" />
                            Live on Store
                          </span>
                        </td>
                        <td className="py-3 px-3.5 text-right">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toast.info(`"${p.name}" updated`)}
                            className="h-8 px-2.5 text-xs font-semibold rounded-lg hover:bg-secondary cursor-pointer"
                          >
                            Edit Item
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODALS ── */}
      <AddOfflineProductModal
        open={addOfflineModalOpen}
        onClose={() => setAddOfflineModalOpen(false)}
      />
      <AddProductModal
        open={addOnlineModalOpen}
        onClose={() => setAddOnlineModalOpen(false)}
      />
      <MasterCatalogModal
        open={masterModalOpen}
        onClose={() => setMasterModalOpen(false)}
        onSelectMaster={() => {
          setMasterModalOpen(false)
          setAddOnlineModalOpen(true)
        }}
      />
      <BarcodeLabelsModal open={barcodeModalOpen} onClose={() => setBarcodeModalOpen(false)} />
      <StockTransferModal open={transferModalOpen} onClose={() => setTransferModalOpen(false)} />
      <ManageBranchesModal
        open={manageBranchesModalOpen}
        onClose={() => setManageBranchesModalOpen(false)}
      />
      {invoiceModalOpen && (
        <PosInvoiceModal
          open={invoiceModalOpen}
          onClose={() => setInvoiceModalOpen(false)}
          order={selectedInvoice}
        />
      )}
    </div>
  )
}
