'use client'

import { useState } from 'react'
import { Dialog } from '@base-ui/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  BRANCHES,
  PosProductItem,
  executeStockTransfer,
  getPosProducts,
} from '@/lib/pos-store'
import { ArrowRight, ArrowRightLeft, Building2, Package, RefreshCw } from 'lucide-react'
import { toast } from 'sonner'

export function StockTransferModal({
  open,
  onClose,
  initialProduct,
}: {
  open: boolean
  onClose: () => void
  initialProduct?: PosProductItem | null
}) {
  const products = getPosProducts()
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialProduct?.id || products[0]?.id || ''
  )
  const [fromBranch, setFromBranch] = useState<'B1' | 'B2' | 'ONLINE'>('B2')
  const [toBranch, setToBranch] = useState<'B1' | 'B2' | 'ONLINE'>('B1')
  const [quantity, setQuantity] = useState<number>(5)
  const [reason, setReason] = useState('Showroom stock replenishment for weekend demand')
  const [loading, setLoading] = useState(false)

  const activeProduct =
    products.find((p) => p.id === selectedProductId) || initialProduct || products[0]

  const getSourceAvailable = () => {
    if (!activeProduct) return 0
    if (fromBranch === 'B1') return activeProduct.b1Stock
    if (fromBranch === 'B2') return activeProduct.b2Stock
    return activeProduct.onlineStock
  }

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault()
    if (fromBranch === toBranch) {
      toast.error('Source and Destination branches cannot be the same!')
      return
    }

    const available = getSourceAvailable()
    if (quantity <= 0) {
      toast.error('Transfer quantity must be greater than 0.')
      return
    }

    if (quantity > available) {
      toast.error(`Cannot transfer ${quantity} units! Only ${available} available at source.`)
      return
    }

    setLoading(true)
    try {
      const success = executeStockTransfer(
        fromBranch,
        toBranch,
        selectedProductId,
        quantity,
        reason,
        'Rajeshbhai (Admin)'
      )

      if (success) {
        toast.success(
          `Successfully transferred ${quantity} units of ${activeProduct?.sku} to ${
            toBranch === 'B1' ? 'Nexus-1 Showroom' : toBranch === 'B2' ? 'Station Rd Outlet' : 'Online Warehouse'
          }!`
        )
        onClose()
      } else {
        toast.error('Failed to complete stock transfer. Please check quantities.')
      }
    } catch (err) {
      toast.error('Error executing transfer.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150" />

        <Dialog.Popup
          className="
            fixed left-1/2 top-1/2 z-50
            w-[calc(100%-2rem)] max-w-lg
            -translate-x-1/2 -translate-y-1/2
            rounded-2xl border border-border bg-card
            p-5 sm:p-6 shadow-2xl outline-none duration-150
            max-h-[92vh] overflow-y-auto
            data-[starting-style]:scale-95
            data-[starting-style]:opacity-0
          "
        >
          <div className="flex items-center justify-between border-b border-border pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
                <ArrowRightLeft className="size-5" />
              </span>
              <div>
                <Dialog.Title className="text-lg font-bold font-serif tracking-tight text-foreground">
                  Inter-Branch Stock Transfer
                </Dialog.Title>
                <Dialog.Description className="text-xs text-muted-foreground">
                  Move bag inventory between Nadiad Showroom, Outlet, and Online Warehouse.
                </Dialog.Description>
              </div>
            </div>
            <Dialog.Close
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
              aria-label="Close"
            >
              ✕
            </Dialog.Close>
          </div>

          <form onSubmit={handleTransfer} className="space-y-4 pt-4 text-xs">
            {/* Bag Model Selection */}
            <div className="space-y-1.5">
              <label className="font-semibold text-foreground">Select Bag Model / SKU *</label>
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="h-9.5 w-full rounded-md border border-input bg-background px-3 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.sku} · {p.name} (B1: {p.b1Stock} | B2: {p.b2Stock} | Web: {p.onlineStock})
                  </option>
                ))}
              </select>
            </div>

            {/* Current Distribution Card */}
            {activeProduct && (
              <div className="grid grid-cols-3 gap-2 rounded-xl bg-secondary/50 p-3 border border-border">
                <div className="text-center">
                  <span className="text-[10px] uppercase font-semibold text-muted-foreground">B1 Showroom</span>
                  <p className="text-base font-bold text-primary">{activeProduct.b1Stock} units</p>
                </div>
                <div className="text-center border-x border-border/80">
                  <span className="text-[10px] uppercase font-semibold text-muted-foreground">B2 Outlet</span>
                  <p className="text-base font-bold text-foreground">{activeProduct.b2Stock} units</p>
                </div>
                <div className="text-center">
                  <span className="text-[10px] uppercase font-semibold text-muted-foreground">Online Depot</span>
                  <p className="text-base font-bold text-foreground">{activeProduct.onlineStock} units</p>
                </div>
              </div>
            )}

            {/* From & To Branch Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              {/* FROM */}
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Source (Transfer From) *</label>
                <select
                  value={fromBranch}
                  onChange={(e) => setFromBranch(e.target.value as any)}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="B2">Branch 2: Station Rd Outlet</option>
                  <option value="B1">Branch 1: Nexus-1 Showroom</option>
                  <option value="ONLINE">Online Central Warehouse</option>
                </select>
                <p className="text-[11px] text-muted-foreground">
                  Available at Source: <strong className="text-foreground">{getSourceAvailable()} units</strong>
                </p>
              </div>

              {/* TO */}
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Destination (Transfer To) *</label>
                <select
                  value={toBranch}
                  onChange={(e) => setToBranch(e.target.value as any)}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="B1">Branch 1: Nexus-1 Showroom</option>
                  <option value="B2">Branch 2: Station Rd Outlet</option>
                  <option value="ONLINE">Online Central Warehouse</option>
                </select>
                <p className="text-[11px] text-emerald-600 font-medium">Ready to receive stock</p>
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-1.5">
              <label className="font-semibold text-foreground">Transfer Quantity (Units) *</label>
              <Input
                type="number"
                min={1}
                max={getSourceAvailable()}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="h-9.5 text-xs"
                required
              />
            </div>

            {/* Reason */}
            <div className="space-y-1.5">
              <label className="font-semibold text-foreground">Reason for Stock Movement</label>
              <Input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Replenish showroom display racks"
                className="h-9 text-xs"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
              <Button type="button" variant="outline" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                disabled={loading || quantity <= 0 || quantity > getSourceAvailable() || fromBranch === toBranch}
                className="gap-1.5 bg-primary text-primary-foreground font-semibold"
              >
                <ArrowRightLeft className="size-4" />
                {loading ? 'Transferring...' : `Transfer ${quantity} Bags Now`}
              </Button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
