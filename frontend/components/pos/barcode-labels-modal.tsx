'use client'

import { useState } from 'react'
import { Dialog } from '@base-ui/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PosProductItem, getPosProducts } from '@/lib/pos-store'
import { Barcode, Check, Copy, Download, Printer, Tag, X } from 'lucide-react'
import { toast } from 'sonner'

export function BarcodeLabelsModal({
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
  const [labelCount, setLabelCount] = useState<number>(12)
  const [includeMRP, setIncludeMRP] = useState(true)
  const [includeSKU, setIncludeSKU] = useState(true)

  const activeProduct =
    products.find((p) => p.id === selectedProductId) || initialProduct || products[0]

  const handlePrint = () => {
    window.print()
  }

  const handleCopyBarcode = () => {
    if (activeProduct) {
      navigator.clipboard.writeText(activeProduct.barcode)
      toast.success(`Barcode ${activeProduct.barcode} copied to clipboard!`)
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150" />

        <Dialog.Popup
          className="
            fixed left-1/2 top-1/2 z-50
            w-[calc(100%-2rem)] max-w-2xl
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
                <Barcode className="size-5" />
              </span>
              <div>
                <Dialog.Title className="text-lg font-bold font-serif tracking-tight text-foreground">
                  Barcode Label Generator & Sticker Print
                </Dialog.Title>
                <Dialog.Description className="text-xs text-muted-foreground">
                  Generate high-density barcode tags to attach to bag hangtags.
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

          <div className="space-y-5 pt-4">
            {/* Top Config Controls */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {/* Product Selector */}
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-foreground">Select Bag Model</label>
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.sku} · {p.name} (MRP: ₹{p.mrp})
                    </option>
                  ))}
                </select>
              </div>

              {/* Number of Stickers */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Sticker Copies</label>
                <Input
                  type="number"
                  min={1}
                  max={60}
                  value={labelCount}
                  onChange={(e) => setLabelCount(Math.max(1, parseInt(e.target.value) || 1))}
                  className="h-9 text-xs"
                />
              </div>
            </div>

            {/* Label Options */}
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeMRP}
                  onChange={(e) => setIncludeMRP(e.target.checked)}
                  className="rounded border-input text-primary focus:ring-primary size-3.5"
                />
                <span>Include MRP & Retail Price</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeSKU}
                  onChange={(e) => setIncludeSKU(e.target.checked)}
                  className="rounded border-input text-primary focus:ring-primary size-3.5"
                />
                <span>Include SKU Code</span>
              </label>
              <button
                type="button"
                onClick={handleCopyBarcode}
                className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline cursor-pointer"
              >
                <Copy className="size-3" /> Copy Barcode ({activeProduct?.barcode})
              </button>
            </div>

            {/* Print Preview Sheet (Visual Code128 representation) */}
            <div className="rounded-xl border border-dashed border-border bg-secondary/30 p-4">
              <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Sticker Sheet Print Preview ({labelCount} Labels)</span>
                <span className="text-[10px] text-muted-foreground">Standard 50x25mm / 2x1 Inch Tags</span>
              </div>

              <div
                id="printable-barcode-sheet"
                className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[300px] overflow-y-auto p-2 bg-background rounded-lg border border-border"
              >
                {Array.from({ length: labelCount }).map((_, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-between rounded-md border border-neutral-300 bg-white p-2 text-neutral-900 shadow-2xs text-center"
                  >
                    {/* Header */}
                    <div className="text-[9px] font-bold tracking-wider uppercase text-neutral-700">
                      N. KUMAR · THE BAG SHOP
                    </div>
                    <div className="text-[10px] font-bold truncate max-w-[140px] text-neutral-900 leading-tight">
                      {activeProduct?.name}
                    </div>

                    {/* Barcode Graphic Lines */}
                    <div className="my-1 flex flex-col items-center">
                      <div className="flex h-7 items-end gap-[1.5px] px-1">
                        {[4, 2, 6, 3, 5, 2, 7, 4, 3, 6, 2, 5, 4, 7, 3, 6, 2, 5, 3, 4, 6, 2, 5, 4, 7, 3, 5, 2, 6, 4].map((h, i) => (
                          <span
                            key={i}
                            className={`inline-block ${i % 2 === 0 ? 'bg-neutral-950' : 'bg-neutral-800'}`}
                            style={{ width: i % 3 === 0 ? '2px' : '1px', height: `${12 + h * 2}px` }}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[9px] font-bold tracking-widest text-neutral-900">
                        {activeProduct?.barcode}
                      </span>
                    </div>

                    {/* Footer Info */}
                    <div className="flex items-center justify-between w-full text-[9px] font-semibold text-neutral-800 border-t border-neutral-200 pt-0.5 mt-0.5">
                      {includeSKU && <span>SKU: {activeProduct?.sku}</span>}
                      {includeMRP && <span>MRP: ₹{activeProduct?.mrp}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
              <Button variant="outline" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button size="sm" onClick={handlePrint} className="gap-1.5 bg-primary text-primary-foreground">
                <Printer className="size-4" />
                Print Sticker Sheet
              </Button>
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
