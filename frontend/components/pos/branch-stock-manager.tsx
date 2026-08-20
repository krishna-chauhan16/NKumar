'use client'

import { useState, useEffect } from 'react'
import {
  PosProductItem,
  getPosProducts,
  getActiveBranch,
  togglePublishOnline,
  getBranchDetails,
  BRANCHES,
} from '@/lib/pos-store'
import { getActiveUser, isMasterAdmin, getUserBranch } from '@/lib/auth-store'
import {
  AlertTriangle,
  ArrowRightLeft,
  Barcode,
  Building2,
  CheckCircle2,
  Download,
  Globe,
  Lock,
  Package,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Store,
  Tag,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BarcodeLabelsModal } from './barcode-labels-modal'
import { StockTransferModal } from './stock-transfer-modal'
import { AddOfflineProductModal } from './add-offline-product-modal'
import { toast } from 'sonner'

export function BranchStockManager() {
  const [products, setProducts] = useState<PosProductItem[]>([])
  const [activeBranch, setActiveBranchState] = useState<string>('B1')
  const [userAssignedBranch, setUserAssignedBranch] = useState<string | null>(null)
  const [isSuper, setIsSuper] = useState<boolean>(true)

  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('ALL')
  const [selectedProduct, setSelectedProduct] = useState<PosProductItem | null>(null)
  const [barcodeModalOpen, setBarcodeModalOpen] = useState(false)
  const [transferModalOpen, setTransferModalOpen] = useState(false)
  const [addOfflineModalOpen, setAddOfflineModalOpen] = useState(false)

  const reloadData = () => {
    setProducts(getPosProducts())
    const user = getActiveUser()
    const assigned = getUserBranch(user)
    setUserAssignedBranch(assigned)
    const superAdmin = isMasterAdmin(user)
    setIsSuper(superAdmin)

    if (assigned) {
      setActiveBranchState(assigned)
    } else {
      setActiveBranchState(getActiveBranch())
    }
  }

  useEffect(() => {
    reloadData()
    window.addEventListener('nkumar_pos_products_updated', reloadData)
    window.addEventListener('nkumar_branch_changed', reloadData)
    window.addEventListener('nkumar_pos_transfers_updated', reloadData)
    window.addEventListener('auth_state_changed', reloadData)

    return () => {
      window.removeEventListener('nkumar_pos_products_updated', reloadData)
      window.removeEventListener('nkumar_branch_changed', reloadData)
      window.removeEventListener('nkumar_pos_transfers_updated', reloadData)
      window.removeEventListener('auth_state_changed', reloadData)
    }
  }, [])

  const handleToggleOnline = (productId: string, productName: string) => {
    if (!isSuper) {
      toast.error('Only Master Admin can publish products to the online website!')
      return
    }
    const isNowOnline = togglePublishOnline(productId)
    if (isNowOnline) {
      toast.success(`"${productName}" is now published and live on the online website!`)
    } else {
      toast.info(`"${productName}" is now restricted to offline showroom stock only.`)
    }
  }

  const categories = ['ALL', ...Array.from(new Set(products.map((p) => p.category)))]

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.includes(searchQuery)
    const matchesCat = categoryFilter === 'ALL' || p.category === categoryFilter
    return matchesSearch && matchesCat
  })

  const totalB1 = products.reduce((sum, p) => sum + p.b1Stock, 0)
  const totalB2 = products.reduce((sum, p) => sum + p.b2Stock, 0)
  const totalOnline = products.reduce((sum, p) => sum + p.onlineStock, 0)
  const grandTotal = totalB1 + totalB2 + totalOnline

  const currentBranchObj = getBranchDetails(activeBranch)

  return (
    <div className="space-y-5 font-sans">
      {/* ── Metric Cards ── */}
      {isSuper ? (
        // MASTER ADMIN: SEE ALL BRANCHES
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Branch 1 (Nexus-1)</span>
              <Store className="size-5 text-primary" />
            </div>
            <p className="text-2xl font-bold text-primary font-serif">{totalB1} <span className="text-xs font-medium text-muted-foreground">bags</span></p>
            <span className="text-[11px] font-semibold text-muted-foreground">College Road Showroom</span>
          </div>

          <div className="rounded-2xl border-2 border-gold/30 bg-gold/5 p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-foreground">Branch 2 (Station Rd)</span>
              <Building2 className="size-5 text-gold" />
            </div>
            <p className="text-2xl font-bold text-foreground font-serif">{totalB2} <span className="text-xs font-medium text-muted-foreground">bags</span></p>
            <span className="text-[11px] font-semibold text-muted-foreground">Station Road Outlet</span>
          </div>

          <div className="rounded-2xl border-2 border-blue-500/30 bg-blue-500/5 p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Online Store</span>
              <Package className="size-5 text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-foreground font-serif">{totalOnline} <span className="text-xs font-medium text-muted-foreground">bags</span></p>
            <span className="text-[11px] font-semibold text-muted-foreground">Allocated for Web Buyers</span>
          </div>

          <div className="rounded-2xl border-2 border-emerald-500/30 bg-emerald-500/5 p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Total Stock</span>
              <Sparkles className="size-5 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-emerald-700 font-serif">{grandTotal} <span className="text-xs font-medium text-muted-foreground">bags</span></p>
            <span className="text-[11px] font-semibold text-muted-foreground">Consolidated across Nadiad</span>
          </div>
        </div>
      ) : (
        // BRANCH STAFF: ONLY SEE THEIR OWN BRANCH METRIC
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">{currentBranchObj.name}</span>
              <Store className="size-5 text-primary" />
            </div>
            <p className="text-2xl font-bold text-primary font-serif">
              {userAssignedBranch === 'B1' ? totalB1 : totalB2} <span className="text-xs font-medium text-muted-foreground">bags in store</span>
            </p>
            <span className="text-[11px] font-semibold text-muted-foreground">{currentBranchObj.address}</span>
          </div>

          <div className="rounded-2xl border-2 border-border bg-card p-4 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-muted-foreground">Store Manager</span>
              <p className="text-base font-bold text-foreground mt-1">{currentBranchObj.managerName}</p>
              <span className="text-[11px] text-muted-foreground">{currentBranchObj.phone}</span>
            </div>
            <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary font-bold">
              <Lock className="size-4" />
            </span>
          </div>
        </div>
      )}

      {/* ── Filters & Action Header ── */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-2 max-w-md">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by bag model, SKU, or barcode..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 pl-10 text-xs font-medium"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="h-10 rounded-xl border border-input bg-background px-3 text-xs font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === 'ALL' ? 'All Categories' : c}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            onClick={() => setAddOfflineModalOpen(true)}
            className="h-10 gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs cursor-pointer"
          >
            <Plus className="size-4" />
            Add Offline Bag
          </Button>

          {isSuper && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setSelectedProduct(null)
                setTransferModalOpen(true)
              }}
              className="h-10 gap-1.5 text-xs border-primary/30 text-primary hover:bg-primary/10 font-bold rounded-xl cursor-pointer shadow-xs"
            >
              <ArrowRightLeft className="size-4" />
              Transfer Stock
            </Button>
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedProduct(null)
              setBarcodeModalOpen(true)
            }}
            className="h-10 gap-1.5 text-xs font-bold rounded-xl border-border hover:bg-secondary cursor-pointer"
          >
            <Barcode className="size-4" />
            Print Barcodes
          </Button>
        </div>
      </div>

      {/* ── Stock Table ── */}
      <div className="rounded-2xl border-2 border-border bg-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b-2 border-border bg-secondary/50 text-foreground font-bold text-xs">
                <th className="py-3.5 px-3.5">Bag Model & SKU</th>
                {isSuper && <th className="py-3.5 px-3">Online Status</th>}
                <th className="py-3.5 px-3 text-right">Selling Price</th>
                {isSuper ? (
                  <>
                    <th className="py-3.5 px-3 text-center bg-primary/10 text-primary font-bold">Branch 1 (Nexus-1)</th>
                    <th className="py-3.5 px-3 text-center">Branch 2 (Station Rd)</th>
                    <th className="py-3.5 px-3 text-center font-bold">Total Stock</th>
                  </>
                ) : (
                  <th className="py-3.5 px-3 text-center bg-primary/10 text-primary font-bold">
                    Available Stock ({currentBranchObj.code})
                  </th>
                )}
                <th className="py-3.5 px-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/80">
              {filteredProducts.map((product) => {
                const totalItemStock = product.b1Stock + product.b2Stock + product.onlineStock
                const isB1Low = product.b1Stock <= product.minThreshold
                const isB2Low = product.b2Stock <= product.minThreshold
                const isOnline = product.isPublishedOnline ?? false
                const staffStock = userAssignedBranch === 'B1' ? product.b1Stock : product.b2Stock

                return (
                  <tr key={product.id} className="hover:bg-secondary/30 transition-colors">
                    {/* Bag Image & SKU */}
                    <td className="py-3 px-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="size-11 rounded-xl object-cover border border-border shrink-0 shadow-2xs"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-foreground text-xs truncate max-w-[200px]">{product.name}</p>
                          <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded">
                            {product.sku}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Online vs Offline Status (Only Super Admin can toggle) */}
                    {isSuper && (
                      <td className="py-3 px-3">
                        <button
                          type="button"
                          onClick={() => handleToggleOnline(product.id, product.name)}
                          className={`
                            inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition-all cursor-pointer shadow-2xs
                            ${
                              isOnline
                                ? 'bg-blue-500/15 text-blue-700 border border-blue-500/30 hover:bg-blue-500/25'
                                : 'bg-secondary text-muted-foreground border border-border hover:bg-muted'
                            }
                          `}
                          title="Click to publish/unpublish from online storefront"
                        >
                          {isOnline ? (
                            <>
                              <Globe className="size-3 text-blue-600" />
                              <span>Live Online</span>
                            </>
                          ) : (
                            <>
                              <Store className="size-3 text-muted-foreground" />
                              <span>Offline Only</span>
                            </>
                          )}
                        </button>
                      </td>
                    )}

                    {/* Price */}
                    <td className="py-3 px-3 text-right">
                      <p className="font-bold text-foreground text-sm font-serif">₹{product.price}</p>
                      <p className="text-[10px] text-muted-foreground line-through font-mono">₹{product.mrp}</p>
                    </td>

                    {/* Branch Stock Columns */}
                    {isSuper ? (
                      <>
                        <td className="py-3 px-3 text-center bg-primary/5">
                          <span
                            className={`
                              inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-bold text-xs shadow-2xs
                              ${product.b1Stock === 0 ? 'bg-destructive/15 text-destructive' : isB1Low ? 'bg-amber-500/15 text-amber-700' : 'bg-emerald-500/15 text-emerald-700'}
                            `}
                          >
                            {product.b1Stock} units
                          </span>
                          <span className="block text-[10px] text-muted-foreground mt-0.5">{product.rackLocationB1 || 'Rack A'}</span>
                        </td>

                        <td className="py-3 px-3 text-center">
                          <span
                            className={`
                              inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-bold text-xs
                              ${product.b2Stock === 0 ? 'bg-destructive/15 text-destructive' : isB2Low ? 'bg-amber-500/15 text-amber-700' : 'bg-secondary text-foreground'}
                            `}
                          >
                            {product.b2Stock} units
                          </span>
                          <span className="block text-[10px] text-muted-foreground mt-0.5">{product.rackLocationB2 || 'Depot'}</span>
                        </td>

                        <td className="py-3 px-3 text-center font-bold text-sm text-foreground font-serif">
                          {totalItemStock}
                        </td>
                      </>
                    ) : (
                      // Single Column for Branch Staff
                      <td className="py-3 px-3 text-center bg-primary/5">
                        <span
                          className={`
                            inline-flex items-center gap-1 rounded-full px-3 py-1 font-bold text-sm shadow-2xs
                            ${staffStock === 0 ? 'bg-destructive/15 text-destructive' : staffStock <= 5 ? 'bg-amber-500/15 text-amber-700' : 'bg-emerald-500/15 text-emerald-700'}
                          `}
                        >
                          {staffStock} units
                        </span>
                        <span className="block text-[10px] text-muted-foreground mt-0.5">
                          {userAssignedBranch === 'B1' ? product.rackLocationB1 || 'Rack A' : product.rackLocationB2 || 'Depot'}
                        </span>
                      </td>
                    )}

                    {/* Actions */}
                    <td className="py-3 px-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedProduct(product)
                            setBarcodeModalOpen(true)
                          }}
                          className="h-8 px-2 text-xs font-semibold gap-1 cursor-pointer"
                          title="Print Barcode Stickers"
                        >
                          <Barcode className="size-3.5" /> Barcode
                        </Button>
                        {isSuper && (
                          <Button
                            size="sm"
                            onClick={() => {
                              setSelectedProduct(product)
                              setTransferModalOpen(true)
                            }}
                            className="h-8 px-2 text-xs font-semibold gap-1 bg-primary text-primary-foreground cursor-pointer shadow-2xs"
                            title="Transfer to other branch"
                          >
                            <ArrowRightLeft className="size-3.5" /> Transfer
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      {addOfflineModalOpen && (
        <AddOfflineProductModal
          open={addOfflineModalOpen}
          onClose={() => setAddOfflineModalOpen(false)}
        />
      )}

      {barcodeModalOpen && (
        <BarcodeLabelsModal
          open={barcodeModalOpen}
          onClose={() => setBarcodeModalOpen(false)}
          initialProduct={selectedProduct}
        />
      )}

      {transferModalOpen && (
        <StockTransferModal
          open={transferModalOpen}
          onClose={() => setTransferModalOpen(false)}
          initialProduct={selectedProduct}
        />
      )}
    </div>
  )
}
