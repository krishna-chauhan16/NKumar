'use client'

import { useState, useRef, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { findProductByBarcodeOrSku, PosProductItem } from '@/lib/pos-store'
import { Barcode, Camera, Check, Search, Sparkles, X } from 'lucide-react'
import { toast } from 'sonner'

export function BarcodeScanner({
  onProductScanned,
  className = '',
}: {
  onProductScanned: (product: PosProductItem) => void
  className?: string
}) {
  const [barcodeInput, setBarcodeInput] = useState('')
  const [cameraActive, setCameraActive] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // Focus input automatically on mount for instant barcode gun scanning
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!barcodeInput.trim()) return

    const product = findProductByBarcodeOrSku(barcodeInput)
    if (product) {
      onProductScanned(product)
      toast.success(`Scanned: ${product.name} (₹${product.price})`)
      setBarcodeInput('')
    } else {
      toast.error(`No bag found with barcode/SKU "${barcodeInput}". Try typing SKU or Name.`)
    }
  }

  const simulateCameraScan = (barcode: string) => {
    const product = findProductByBarcodeOrSku(barcode)
    if (product) {
      onProductScanned(product)
      toast.success(`Camera Detected: ${product.name}!`)
      setCameraActive(false)
    }
  }

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Scanner Barcode Input Box (Gun & Typing wedge) */}
      <form onSubmit={handleScanSubmit} className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <Barcode className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-primary" />
          <Input
            ref={inputRef}
            type="text"
            placeholder="Scan barcode gun / Type SKU / Bag Name & press Enter..."
            value={barcodeInput}
            onChange={(e) => setBarcodeInput(e.target.value)}
            className="h-11 rounded-xl border-primary/40 bg-background pl-10 pr-24 text-xs shadow-xs focus-visible:ring-primary font-medium"
          />
          <button
            type="button"
            onClick={() => setCameraActive(!cameraActive)}
            className={`
              absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer
              ${cameraActive ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground hover:bg-muted'}
            `}
          >
            <Camera className="size-3.5" />
            <span className="hidden sm:inline">{cameraActive ? 'Close Cam' : 'Camera'}</span>
          </button>
        </div>

        <Button type="submit" className="h-11 rounded-xl px-4 text-xs font-semibold gap-1 bg-primary text-primary-foreground shadow-xs">
          <Search className="size-3.5" />
          <span>Add</span>
        </Button>
      </form>

      {/* Camera Live Scanner Simulator Box */}
      {cameraActive && (
        <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-primary bg-neutral-950 p-4 text-white animate-in fade-in zoom-in-95 duration-150">
          <button
            type="button"
            onClick={() => setCameraActive(false)}
            className="absolute right-3 top-3 rounded-full bg-neutral-800 p-1 text-white hover:bg-neutral-700"
          >
            <X className="size-3.5" />
          </button>

          <div className="flex flex-col items-center justify-center py-4 text-center space-y-3">
            <div className="relative flex size-36 items-center justify-center rounded-xl border-2 border-primary/70 bg-neutral-900/80">
              <div className="absolute inset-x-2 top-1/2 h-0.5 bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,1)]"></div>
              <Barcode className="size-16 text-neutral-600 opacity-60" />
            </div>
            <div>
              <p className="text-xs font-semibold text-neutral-200">Point Camera at Bag Hangtag Barcode</p>
              <p className="text-[10px] text-neutral-400">Barcode scanner auto-detects standard 1D/2D codes</p>
            </div>

            {/* Quick Simulation Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
              <span className="text-[10px] text-neutral-400">Quick Test:</span>
              <button
                type="button"
                onClick={() => simulateCameraScan('890100100101')}
                className="rounded bg-neutral-800 px-2 py-0.5 text-[10px] text-primary hover:bg-neutral-700 font-mono"
              >
                Laptop 32L
              </button>
              <button
                type="button"
                onClick={() => simulateCameraScan('890100100102')}
                className="rounded bg-neutral-800 px-2 py-0.5 text-[10px] text-primary hover:bg-neutral-700 font-mono"
              >
                School Bag 28L
              </button>
              <button
                type="button"
                onClick={() => simulateCameraScan('890100100103')}
                className="rounded bg-neutral-800 px-2 py-0.5 text-[10px] text-primary hover:bg-neutral-700 font-mono"
              >
                Duffle Trolley
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
