'use client'

import { useState, useEffect } from 'react'
import {
  Check,
  Edit2,
  Layers,
  Package,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  getMasterItems,
  saveMasterItem,
  type MasterItem,
} from '@/lib/item-master'

export function MasterCatalogModal({
  open,
  onClose,
  onSelectMaster,
}: {
  open: boolean
  onClose: () => void
  onSelectMaster?: (item: MasterItem) => void
}) {
  const [masters, setMasters] = useState<MasterItem[]>([])
  const [search, setSearch] = useState('')
  const [isCreatingNew, setIsCreatingNew] = useState(false)
  const [editingItem, setEditingItem] = useState<MasterItem | null>(null)

  const [form, setForm] = useState<MasterItem>({
    sku: '',
    name: '',
    brand: 'N Kumar Originals',
    category: 'Travel Bags & Trolleys',
    defaultMrp: 4999,
    defaultPrice: 2499,
    material: 'Polycarbonate Hard-Shell',
    capacity: '45L',
    laptopSize: 'Up to 15.6 inch',
    lockType: 'TSA Approved Combination Lock',
    wheels: '4-Wheel 360° Silent Spinners',
    waterResistance: 'Water Resistant',
    warranty: '3 Years Warranty',
    defaultColors: ['#1F2937', '#8D6E63'],
    badge: 'New Arrival',
    description: '',
  })

  useEffect(() => {
    if (open) {
      setMasters(getMasterItems())
      setIsCreatingNew(false)
      setEditingItem(null)
    }
  }, [open])

  if (!open) return null

  const filtered = masters.filter(
    (m) =>
      m.sku.toLowerCase().includes(search.toLowerCase()) ||
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase()) ||
      m.brand.toLowerCase().includes(search.toLowerCase())
  )

  const handleSaveMaster = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.sku.trim() || !form.name.trim()) {
      toast.error('SKU Code and Product Name are required')
      return
    }

    const updated = saveMasterItem({
      ...form,
      sku: form.sku.trim().toUpperCase(),
    })
    setMasters(updated)
    toast.success(`Master template for "${form.sku.toUpperCase()}" saved!`)
    setIsCreatingNew(false)
    setEditingItem(null)
  }

  const startEdit = (item: MasterItem) => {
    setForm(item)
    setEditingItem(item)
    setIsCreatingNew(true)
  }

  const startCreate = () => {
    setForm({
      sku: '',
      name: '',
      brand: 'N Kumar Originals',
      category: 'Travel Bags & Trolleys',
      defaultMrp: 4999,
      defaultPrice: 2499,
      material: 'Polycarbonate Hard-Shell',
      capacity: '45L',
      laptopSize: 'Up to 15.6 inch',
      lockType: 'TSA Approved Combination Lock',
      wheels: '4-Wheel 360° Silent Spinners',
      waterResistance: 'Water Resistant',
      warranty: '3 Years Warranty',
      defaultColors: ['#1F2937', '#8D6E63'],
      badge: 'New Arrival',
      description: '',
    })
    setEditingItem(null)
    setIsCreatingNew(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-2xl my-auto animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-border shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
              <Layers className="size-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif text-foreground flex items-center gap-2">
                Item Master Catalog
                <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-semibold text-gold-foreground">
                  {masters.length} Pre-configured Templates
                </span>
              </h2>
              <p className="text-xs text-muted-foreground">
                Define standard SKUs, categories, brands, materials, and prices for 1-click auto-fetch.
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

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {!isCreatingNew ? (
            <>
              {/* Controls Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="relative w-full sm:w-80">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search master SKU, name, category..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="h-9 pl-9 text-xs"
                  />
                </div>
                <Button
                  onClick={startCreate}
                  size="sm"
                  className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground w-full sm:w-auto"
                >
                  <Plus className="size-3.5" />
                  Create New Master SKU
                </Button>
              </div>

              {/* Master List Table */}
              <div className="rounded-xl border border-border overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-secondary/40 border-b border-border text-muted-foreground">
                    <tr>
                      <th className="py-2.5 px-3 font-semibold">SKU Code</th>
                      <th className="py-2.5 px-3 font-semibold">Product Name</th>
                      <th className="py-2.5 px-3 font-semibold">Brand & Category</th>
                      <th className="py-2.5 px-3 font-semibold">Default MRP / Price</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {filtered.map((item) => (
                      <tr
                        key={item.sku}
                        className="hover:bg-secondary/20 transition-colors group"
                      >
                        <td className="py-3 px-3 font-mono font-bold text-primary">
                          {item.sku}
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-medium text-foreground">{item.name}</div>
                          <div className="text-[11px] text-muted-foreground line-clamp-1">
                            {item.material} • {item.capacity}
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <span className="font-semibold text-foreground">{item.brand}</span>
                          <span className="text-muted-foreground block text-[11px]">
                            {item.category}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span className="font-bold text-foreground">
                            ₹{item.defaultPrice.toLocaleString('en-IN')}
                          </span>{' '}
                          <span className="text-[11px] text-muted-foreground line-through">
                            ₹{item.defaultMrp.toLocaleString('en-IN')}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {onSelectMaster && (
                              <Button
                                size="xs"
                                variant="outline"
                                onClick={() => {
                                  onSelectMaster(item)
                                  onClose()
                                }}
                                className="h-7 text-[11px] gap-1 text-primary border-primary/30 hover:bg-primary/10"
                              >
                                <Sparkles className="size-3" />
                                Use Template
                              </Button>
                            )}
                            <Button
                              size="xs"
                              variant="ghost"
                              onClick={() => startEdit(item)}
                              className="size-7 p-0 text-muted-foreground hover:text-foreground"
                              title="Edit Master"
                            >
                              <Edit2 className="size-3.5" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filtered.length === 0 && (
                      <tr>
                        <td colSpan={5} className="text-center py-8 text-muted-foreground">
                          No master items found matching "{search}".
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            /* Create / Edit Form */
            <form onSubmit={handleSaveMaster} className="space-y-4 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <span className="font-bold text-foreground text-sm">
                  {editingItem ? `Edit Master (${editingItem.sku})` : 'Create New Master Template'}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={() => setIsCreatingNew(false)}
                >
                  Back to List
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Master SKU Code *</label>
                  <Input
                    required
                    placeholder="e.g. NK-TR-65-BLU"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value.toUpperCase() })}
                    className="h-9 text-xs font-mono font-bold"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="font-medium text-foreground">Product Name *</label>
                  <Input
                    required
                    placeholder="e.g. Voyager 65cm Medium Check-in Trolley"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Brand</label>
                  <Input
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Category</label>
                  <Input
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-secondary/30 p-3 rounded-xl border border-border">
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Default MRP (₹)</label>
                  <Input
                    type="number"
                    value={form.defaultMrp}
                    onChange={(e) => setForm({ ...form, defaultMrp: Number(e.target.value) })}
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Default Price (₹)</label>
                  <Input
                    type="number"
                    value={form.defaultPrice}
                    onChange={(e) => setForm({ ...form, defaultPrice: Number(e.target.value) })}
                    className="h-9 text-xs font-bold text-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Capacity / Size</label>
                  <Input
                    value={form.capacity}
                    onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Material</label>
                  <Input
                    value={form.material}
                    onChange={(e) => setForm({ ...form, material: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Lock Type</label>
                  <Input
                    value={form.lockType}
                    onChange={(e) => setForm({ ...form, lockType: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Wheels</label>
                  <Input
                    value={form.wheels}
                    onChange={(e) => setForm({ ...form, wheels: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Warranty</label>
                  <Input
                    value={form.warranty}
                    onChange={(e) => setForm({ ...form, warranty: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsCreatingNew(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-primary text-primary-foreground"
                >
                  Save Master Template
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground shrink-0">
          <span>⚡ Changes are instantly available across product entry forms.</span>
          <Button variant="outline" size="xs" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
