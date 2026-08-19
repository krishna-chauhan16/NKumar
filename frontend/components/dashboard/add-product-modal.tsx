'use client'

import { useState, useEffect } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  Database,
  Image as ImageIcon,
  IndianRupee,
  Layers,
  Lock,
  Package,
  Plus,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
  Tag,
  Upload,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  findMasterBySKU,
  getMasterItems,
  saveMasterItem,
  type MasterItem,
} from '@/lib/item-master'
import { MasterCatalogModal } from './master-catalog-modal'

export type BagProductInput = {
  name: string
  sku: string
  brand: string
  category: string
  stockQuantity: number
  lowStockThreshold: number
  mrp: number
  price: number
  material: string
  capacity: string
  laptopSize: string
  lockType: string
  wheels: string
  waterResistance: string
  warranty: string
  colors: string[]
  badge: string
  description: string
}

const CATEGORIES = [
  'Travel Bags & Trolleys',
  'Backpacks',
  'Handbags',
  'Office Bags',
  'Duffle Bags',
  'School Bags',
  'Wallets',
]

const BRANDS = [
  'N Kumar Originals',
  'VIP',
  'Lavie',
  'Baggit',
  'Kamiliant',
  'American Tourister',
  'Safari',
]

const MATERIALS = [
  'Polycarbonate Hard-Shell',
  'Full-Grain Genuine Leather',
  'Vegan PU Leather',
  'Water-Resistant 900D Polyester',
  'Heavy-Duty Canvas',
  'Ripstop Oxford Nylon',
  'High-Grade ABS + PC Film',
]

const WHEEL_OPTIONS = [
  'None (Hand Carry / Backpack)',
  '4-Wheel 360° Silent Spinners',
  '8-Wheel Dual Spinners',
  'Inline Skate Wheels (Duffels)',
]

const LOCK_OPTIONS = [
  'None / Standard Zipper',
  'TSA Approved Combination Lock',
  'Integrated 3-Digit Number Lock',
  'Anti-Theft Hidden Zipper',
]

const POPULAR_COLORS = [
  { name: 'Black', hex: '#1F2937' },
  { name: 'Tan Brown', hex: '#8D6E63' },
  { name: 'Coffee Brown', hex: '#3E2723' },
  { name: 'Ruby Red', hex: '#B03A2E' },
  { name: 'Navy Blue', hex: '#1B4F72' },
  { name: 'Olive Green', hex: '#4D5656' },
  { name: 'Gold / Mustard', hex: '#C9A227' },
]

export function AddProductModal({
  open,
  onClose,
  onAddProduct,
}: {
  open: boolean
  onClose: () => void
  onAddProduct?: (product: BagProductInput) => void
}) {
  const [formData, setFormData] = useState<BagProductInput>({
    name: '',
    sku: '',
    brand: 'N Kumar Originals',
    category: 'Travel Bags & Trolleys',
    stockQuantity: 50,
    lowStockThreshold: 10,
    mrp: 5999,
    price: 2999,
    material: 'Polycarbonate Hard-Shell',
    capacity: '45 Litres (55cm Cabin)',
    laptopSize: 'Up to 15.6 inch',
    lockType: 'TSA Approved Combination Lock',
    wheels: '4-Wheel 360° Silent Spinners',
    waterResistance: 'Water Resistant',
    warranty: '3 Years Manufacturer Warranty',
    colors: ['#1F2937', '#8D6E63'],
    badge: 'New Arrival',
    description: '',
  })

  const [autofilledItem, setAutofilledItem] = useState<MasterItem | null>(null)
  const [saveToMaster, setSaveToMaster] = useState(false)
  const [masterCatalogOpen, setMasterCatalogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [availableMasters, setAvailableMasters] = useState<MasterItem[]>([])

  useEffect(() => {
    if (open) {
      setAvailableMasters(getMasterItems())
    }
  }, [open, masterCatalogOpen])

  if (!open) return null

  // Function to apply master item to form
  const applyMasterItem = (master: MasterItem) => {
    setFormData((prev) => ({
      ...prev,
      sku: master.sku,
      name: master.name,
      brand: master.brand || prev.brand,
      category: master.category || prev.category,
      mrp: master.defaultMrp || prev.mrp,
      price: master.defaultPrice || prev.price,
      material: master.material || prev.material,
      capacity: master.capacity || prev.capacity,
      laptopSize: master.laptopSize || prev.laptopSize,
      lockType: master.lockType || prev.lockType,
      wheels: master.wheels || prev.wheels,
      waterResistance: master.waterResistance || prev.waterResistance,
      warranty: master.warranty || prev.warranty,
      colors: master.defaultColors?.length ? master.defaultColors : prev.colors,
      badge: master.badge || prev.badge,
      description: master.description || prev.description,
    }))
    setAutofilledItem(master)
    toast.success(`✨ Auto-fetched master details for "${master.sku}"!`)
  }

  // Handle SKU input changes with Auto-fetch
  const handleSKUChange = (value: string) => {
    const rawValue = value.toUpperCase()
    setFormData((prev) => ({ ...prev, sku: rawValue }))

    const match = findMasterBySKU(rawValue)
    if (match) {
      applyMasterItem(match)
    } else {
      setAutofilledItem(null)
    }
  }

  const toggleColor = (hex: string) => {
    setFormData((prev) => {
      const exists = prev.colors.includes(hex)
      const colors = exists
        ? prev.colors.filter((c) => c !== hex)
        : [...prev.colors, hex]
      return { ...prev, colors: colors.length ? colors : [hex] }
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      if (!formData.name.trim() || !formData.sku.trim()) {
        toast.error('Please enter product name and SKU')
        setIsSubmitting(false)
        return
      }

      if (formData.price > formData.mrp) {
        toast.error('Selling price cannot be greater than MRP')
        setIsSubmitting(false)
        return
      }

      // Save to Master Catalog if user opted in
      if (saveToMaster) {
        saveMasterItem({
          sku: formData.sku.trim().toUpperCase(),
          name: formData.name,
          brand: formData.brand,
          category: formData.category,
          defaultMrp: formData.mrp,
          defaultPrice: formData.price,
          material: formData.material,
          capacity: formData.capacity,
          laptopSize: formData.laptopSize,
          lockType: formData.lockType,
          wheels: formData.wheels,
          waterResistance: formData.waterResistance,
          warranty: formData.warranty,
          defaultColors: formData.colors,
          badge: formData.badge,
          description: formData.description,
        })
      }

      await new Promise((res) => setTimeout(res, 350))

      toast.success(
        `Added "${formData.name}" with ${formData.stockQuantity} units in stock!`
      )

      onAddProduct?.(formData)
      onClose()
    } catch (err) {
      console.error(err)
      toast.error('Failed to add product')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
        <div className="relative w-full max-w-3xl rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-2xl my-auto animate-in fade-in zoom-in-95 duration-150 max-h-[92vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-gold/15 text-gold-foreground font-bold">
                <Package className="size-5 text-gold" />
              </div>
              <div>
                <h2 className="text-lg font-bold font-serif text-foreground flex items-center gap-2">
                  Add New Bag Product
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                    Auto-Fetch Enabled
                  </span>
                </h2>
                <p className="text-xs text-muted-foreground">
                  Enter SKU code to auto-fetch details from Master Catalog, or customize manually.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Master Autofill Quick Selector Bar */}
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-primary shrink-0" />
              <div className="text-xs">
                <span className="font-semibold text-foreground">Quick Master Template:</span>{' '}
                <span className="text-muted-foreground">Select a pre-configured bag code</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select
                onChange={(e) => {
                  const m = availableMasters.find((item) => item.sku === e.target.value)
                  if (m) applyMasterItem(m)
                }}
                defaultValue=""
                className="h-8 rounded-lg border border-border bg-background px-2.5 text-xs text-foreground font-medium"
              >
                <option value="" disabled>
                  ⚡ Select Master SKU...
                </option>
                {availableMasters.map((m) => (
                  <option key={m.sku} value={m.sku}>
                    {m.sku} — {m.name}
                  </option>
                ))}
              </select>

              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={() => setMasterCatalogOpen(true)}
                className="h-8 gap-1 text-[11px] text-primary border-primary/30 hover:bg-primary/10 whitespace-nowrap"
              >
                <Database className="size-3" />
                Manage Master
              </Button>
            </div>
          </div>

          {/* Autofill Active Banner */}
          {autofilledItem && (
            <div className="mt-3 flex items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-800 dark:text-emerald-300 animate-in fade-in">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>Master Applied:</strong> Auto-fetched details for{' '}
                  <span className="font-semibold font-mono">[{autofilledItem.sku}]</span> {autofilledItem.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setAutofilledItem(null)}
                className="text-[11px] font-medium underline opacity-80 hover:opacity-100"
              >
                Clear
              </button>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-4 space-y-5 text-xs">
            {/* Section 1: Basic Information */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Tag className="size-3.5" />
                <span>General Information</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground flex items-center justify-between">
                    <span>SKU / Master Code <span className="text-destructive">*</span></span>
                    <span className="text-[10px] text-muted-foreground font-normal">Type to auto-fetch</span>
                  </label>
                  <Input
                    required
                    placeholder="e.g. NK-TR-55"
                    value={formData.sku}
                    onChange={(e) => handleSKUChange(e.target.value)}
                    className="h-9 text-xs font-mono font-bold uppercase focus:border-primary"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="font-medium text-foreground">
                    Product Name <span className="text-destructive">*</span>
                  </label>
                  <Input
                    required
                    placeholder="e.g. AeroLite 55cm Cabin Spinner Trolley"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Category *</label>
                  <select
                    className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs text-foreground focus:ring-1 focus:ring-ring"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Brand *</label>
                  <select
                    className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs text-foreground focus:ring-1 focus:ring-ring"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  >
                    {BRANDS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Display Badge</label>
                  <Input
                    placeholder="e.g. Best Seller / 50% OFF"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Stock Quantity & Pricing */}
            <div className="space-y-3 rounded-xl border border-border bg-secondary/30 p-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-primary">
                <span className="flex items-center gap-1.5">
                  <Package className="size-3.5" />
                  Inventory & Pricing Details
                </span>
                <span className="text-[11px] font-normal text-muted-foreground">
                  Margin: ₹{(formData.mrp - formData.price).toLocaleString('en-IN')} (
                  {Math.round(((formData.mrp - formData.price) / (formData.mrp || 1)) * 100) || 0}% Off)
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">
                    Stock Quantity <span className="text-destructive">*</span>
                  </label>
                  <Input
                    type="number"
                    min="0"
                    required
                    value={formData.stockQuantity}
                    onChange={(e) =>
                      setFormData({ ...formData, stockQuantity: Math.max(0, parseInt(e.target.value) || 0) })
                    }
                    className="h-9 text-xs font-bold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Low Stock Alert</label>
                  <Input
                    type="number"
                    min="1"
                    value={formData.lowStockThreshold}
                    onChange={(e) =>
                      setFormData({ ...formData, lowStockThreshold: Math.max(1, parseInt(e.target.value) || 1) })
                    }
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">
                    MRP (₹) <span className="text-destructive">*</span>
                  </label>
                  <Input
                    type="number"
                    min="0"
                    required
                    value={formData.mrp}
                    onChange={(e) =>
                      setFormData({ ...formData, mrp: Math.max(0, parseInt(e.target.value) || 0) })
                    }
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">
                    Selling Price (₹) <span className="text-destructive">*</span>
                  </label>
                  <Input
                    type="number"
                    min="0"
                    required
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: Math.max(0, parseInt(e.target.value) || 0) })
                    }
                    className="h-9 text-xs font-bold text-primary"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Bag Technical Specifications */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Layers className="size-3.5" />
                <span>Bag & Luggage Specifications</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Material</label>
                  <select
                    className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs text-foreground"
                    value={formData.material}
                    onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                  >
                    {MATERIALS.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Capacity / Dimensions</label>
                  <Input
                    placeholder="e.g. 45L / 55 × 38 × 23 cm"
                    value={formData.capacity}
                    onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Laptop Compartment</label>
                  <Input
                    placeholder="e.g. Up to 15.6 inch"
                    value={formData.laptopSize}
                    onChange={(e) => setFormData({ ...formData, laptopSize: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Wheels Configuration</label>
                  <select
                    className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs text-foreground"
                    value={formData.wheels}
                    onChange={(e) => setFormData({ ...formData, wheels: e.target.value })}
                  >
                    {WHEEL_OPTIONS.map((w) => (
                      <option key={w} value={w}>{w}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Lock Type</label>
                  <select
                    className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs text-foreground"
                    value={formData.lockType}
                    onChange={(e) => setFormData({ ...formData, lockType: e.target.value })}
                  >
                    {LOCK_OPTIONS.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Warranty Period</label>
                  <Input
                    placeholder="e.g. 3 Years Warranty"
                    value={formData.warranty}
                    onChange={(e) => setFormData({ ...formData, warranty: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Available Colors */}
            <div className="space-y-2">
              <label className="font-medium text-foreground">Available Color Variants</label>
              <div className="flex flex-wrap items-center gap-2">
                {POPULAR_COLORS.map((c) => {
                  const selected = formData.colors.includes(c.hex)
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => toggleColor(c.hex)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all ${
                        selected
                          ? 'border-primary bg-primary/10 text-foreground font-semibold'
                          : 'border-border text-muted-foreground hover:bg-secondary'
                      }`}
                    >
                      <span
                        className="size-3 rounded-full border border-black/20"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                      {selected && <Check className="size-3 text-primary ml-0.5" />}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Section 5: Description */}
            <div className="space-y-1.5">
              <label className="font-medium text-foreground">Product Description</label>
              <textarea
                rows={2}
                placeholder="Highlight key selling points: e.g. 360 spinner wheels, water-repellent finish, TSA frame, organizer sleeves..."
                className="w-full rounded-lg border border-border bg-background p-2.5 text-xs text-foreground focus:ring-1 focus:ring-ring"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            {/* Save to Master Checkbox */}
            <label className="flex items-center gap-2.5 p-3 rounded-xl border border-border bg-secondary/20 cursor-pointer hover:bg-secondary/40 transition-colors">
              <input
                type="checkbox"
                checked={saveToMaster}
                onChange={(e) => setSaveToMaster(e.target.checked)}
                className="size-4 rounded border-border text-primary focus:ring-primary"
              />
              <div className="text-xs">
                <span className="font-semibold text-foreground">Save as Master Template</span>
                <span className="text-muted-foreground block text-[11px]">
                  Save this SKU configuration to the Master Catalog so typing "{formData.sku || 'SKU'}" auto-fills next time.
                </span>
              </div>
            </label>

            {/* Footer Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <span className="text-[11px] text-muted-foreground">
                ⚡ Ready for instant inventory update
              </span>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className="h-9 px-4 text-xs"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  disabled={isSubmitting}
                  className="h-9 px-5 text-xs bg-primary text-primary-foreground font-medium gap-1.5"
                >
                  <Plus className="size-3.5" />
                  {isSubmitting ? 'Saving Product...' : 'Save Product'}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Master Catalog Manager Modal */}
      <MasterCatalogModal
        open={masterCatalogOpen}
        onClose={() => setMasterCatalogOpen(false)}
        onSelectMaster={(item) => {
          applyMasterItem(item)
          setMasterCatalogOpen(false)
        }}
      />
    </>
  )
}
