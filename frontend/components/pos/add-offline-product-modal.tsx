'use client'

import { useState } from 'react'
import { Dialog } from '@base-ui/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { addOfflineProduct, BRANCHES, PosProductItem } from '@/lib/pos-store'
import { Barcode, Check, Globe, Package, Plus, Sparkles, Store, X } from 'lucide-react'
import { toast } from 'sonner'

export function AddOfflineProductModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [name, setName] = useState('')
  const [sku, setSku] = useState(`NK-BAG-${Math.floor(100 + Math.random() * 900)}`)
  const [barcode, setBarcode] = useState(`890100100${Math.floor(100 + Math.random() * 900)}`)
  const [category, setCategory] = useState('Laptop Backpacks')
  const [price, setPrice] = useState('1499')
  const [mrp, setMrp] = useState('1999')
  const [b1Stock, setB1Stock] = useState('15')
  const [b2Stock, setB2Stock] = useState('10')
  const [color, setColor] = useState('Black')
  const [material, setMaterial] = useState('Waterproof Nylon')
  const [rackLocationB1, setRackLocationB1] = useState('Rack A-01')
  const [isPublishedOnline, setIsPublishedOnline] = useState(false) // Strictly FALSE by default
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      toast.error('Please enter the bag name/model!')
      return
    }

    setLoading(true)
    try {
      const newBag = addOfflineProduct({
        sku: sku.trim().toUpperCase(),
        barcode: barcode.trim(),
        name: name.trim(),
        category,
        mrp: parseFloat(mrp) || 0,
        price: parseFloat(price) || 0,
        costPrice: (parseFloat(price) || 0) * 0.5,
        gstRate: 18,
        hsnCode: '4202',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80',
        color,
        material,
        onlineStock: isPublishedOnline ? 10 : 0,
        b1Stock: parseInt(b1Stock) || 0,
        b2Stock: parseInt(b2Stock) || 0,
        rackLocationB1,
        minThreshold: 5,
        isPublishedOnline,
      })

      toast.success(
        `"${newBag.name}" added successfully to ${isPublishedOnline ? 'Offline & Online' : 'Offline Showroom Stock Only'}!`
      )
      onClose()
      setName('')
    } catch (err) {
      toast.error('Error saving new bag.')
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
            rounded-2xl border-2 border-border bg-card
            p-5 sm:p-6 shadow-2xl outline-none duration-150
            max-h-[92vh] overflow-y-auto
            data-[starting-style]:scale-95
            data-[starting-style]:opacity-0
          "
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
                <Store className="size-5" />
              </span>
              <div>
                <Dialog.Title className="text-lg font-bold font-serif tracking-tight text-foreground">
                  Add Offline Showroom Bag
                </Dialog.Title>
                <Dialog.Description className="text-xs text-muted-foreground">
                  This bag will be allocated to your physical showroom stock only.
                </Dialog.Description>
              </div>
            </div>
            <Dialog.Close className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted cursor-pointer">
              ✕
            </Dialog.Close>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 pt-4 text-xs font-sans">
            {/* Bag Name */}
            <div className="space-y-1">
              <label className="font-bold text-foreground">Bag Name / Model *</label>
              <Input
                required
                type="text"
                placeholder="e.g. Executive Office Laptop Bag 30L"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10 text-xs font-semibold"
              />
            </div>

            {/* Category & Color */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-foreground">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="h-9.5 w-full rounded-md border border-input bg-background px-3 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="Laptop Backpacks">Laptop Backpacks</option>
                  <option value="School Bags">School Bags</option>
                  <option value="Travel & Duffle">Travel & Duffle</option>
                  <option value="College & Casual">College & Casual</option>
                  <option value="Office & Briefcase">Office & Briefcase</option>
                  <option value="Ladies Handbags">Ladies Handbags</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-bold text-foreground">Color</label>
                <Input
                  type="text"
                  placeholder="Black, Navy Blue, Red..."
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="h-9.5 text-xs"
                />
              </div>
            </div>

            {/* SKU & Barcode */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-foreground">SKU Code (Unique)</label>
                <Input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  className="h-9.5 text-xs font-mono font-bold"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-foreground">Barcode Number</label>
                <Input
                  type="text"
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  className="h-9.5 text-xs font-mono"
                />
              </div>
            </div>

            {/* Price & MRP */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-foreground">Selling Price (₹) *</label>
                <Input
                  required
                  type="number"
                  placeholder="1499"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="h-10 text-sm font-bold font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-foreground">MRP Price (₹)</label>
                <Input
                  type="number"
                  placeholder="1999"
                  value={mrp}
                  onChange={(e) => setMrp(e.target.value)}
                  className="h-10 text-sm font-mono text-muted-foreground"
                />
              </div>
            </div>

            {/* Branch 1 & Branch 2 Initial Stock */}
            <div className="rounded-xl border border-border bg-secondary/30 p-3 space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-primary block">
                Initial Stock Allocation
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-foreground">Branch 1 (Nexus-1 Showroom)</label>
                  <Input
                    type="number"
                    min={0}
                    value={b1Stock}
                    onChange={(e) => setB1Stock(e.target.value)}
                    className="h-9 text-xs font-bold text-center bg-background"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-foreground">Branch 2 (Station Rd Outlet)</label>
                  <Input
                    type="number"
                    min={0}
                    value={b2Stock}
                    onChange={(e) => setB2Stock(e.target.value)}
                    className="h-9 text-xs font-bold text-center bg-background"
                  />
                </div>
              </div>
            </div>

            {/* Separation Toggle: Publish Online Checkbox */}
            <div className="rounded-xl border-2 border-dashed border-border bg-card p-3 flex items-start gap-3 cursor-pointer">
              <input
                id="publish-online-toggle"
                type="checkbox"
                checked={isPublishedOnline}
                onChange={(e) => setIsPublishedOnline(e.target.checked)}
                className="mt-0.5 size-4 rounded border-input text-primary focus:ring-primary cursor-pointer"
              />
              <label htmlFor="publish-online-toggle" className="cursor-pointer">
                <span className="font-bold text-foreground text-xs flex items-center gap-1.5">
                  <Globe className="size-3.5 text-blue-500" />
                  Also publish this bag on the online e-commerce website?
                </span>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  If left unchecked, this bag will remain <strong>strictly in your physical showroom</strong> and won&apos;t appear online.
                </p>
              </label>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
              <Button type="button" variant="outline" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                disabled={loading}
                className="h-10 px-5 rounded-xl bg-primary text-primary-foreground font-bold shadow-md cursor-pointer"
              >
                <Plus className="size-4" />
                {loading ? 'Saving...' : 'Add to Showroom Stock'}
              </Button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
