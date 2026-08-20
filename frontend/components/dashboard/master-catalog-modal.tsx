'use client'

import { useState, useEffect } from 'react'
import {
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Database,
  Edit2,
  Factory,
  Layers,
  Package,
  Plus,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
  Store,
  Tag,
  Trash2,
  Truck,
  Wrench,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  BrandMaster,
  CategoryMaster,
  MaterialMaster,
  VendorMaster,
  MasterItem,
  getBrands,
  saveBrand,
  deleteBrand,
  getCategories,
  saveCategory,
  deleteCategory,
  getMaterials,
  saveMaterial,
  deleteMaterial,
  getVendors,
  saveVendor,
  deleteVendor,
  getMasterItems,
  saveMasterItem,
  deleteMasterItem,
  resetAllMastersToDefaults,
} from '@/lib/master-store'

type TabType = 'items' | 'brands' | 'categories' | 'materials' | 'vendors'

export function MasterCatalogModal({
  open,
  onClose,
  onSelectMaster,
}: {
  open: boolean
  onClose: () => void
  onSelectMaster?: (item: MasterItem) => void
}) {
  const [activeTab, setActiveTab] = useState<TabType>('items')
  const [search, setSearch] = useState('')

  // State collections
  const [items, setItems] = useState<MasterItem[]>([])
  const [brands, setBrands] = useState<BrandMaster[]>([])
  const [categories, setCategories] = useState<CategoryMaster[]>([])
  const [materials, setMaterials] = useState<MaterialMaster[]>([])
  const [vendors, setVendors] = useState<VendorMaster[]>([])

  // Modal Sub-Form States
  const [isEditing, setIsEditing] = useState(false)
  const [editingItemSku, setEditingItemSku] = useState<string | null>(null)

  // Item Form
  const [itemForm, setItemForm] = useState<MasterItem>({
    sku: '',
    name: '',
    brand: 'N Kumar Originals',
    category: 'Travel Bags & Trolleys',
    defaultMrp: 4999,
    defaultPrice: 2499,
    material: 'Polycarbonate Hard-Shell (German Bayer Grade)',
    capacity: '45L',
    laptopSize: 'Up to 15.6 inch',
    lockType: 'TSA Approved Combination Lock',
    wheels: '4-Wheel 360° Silent Spinners',
    waterResistance: 'Water Resistant',
    warranty: '5 Years Workshop Warranty (Nadiad)',
    defaultColors: ['#1F2937', '#8D6E63'],
    badge: 'In-House Handcrafted',
    description: '',
    productSource: 'in-house',
  })

  // Brand Form
  const [brandForm, setBrandForm] = useState<BrandMaster>({
    id: '',
    name: '',
    type: 'traded',
    tagline: '',
    warrantyYears: 3,
    origin: 'India',
    isActive: true,
  })

  // Category Form
  const [catForm, setCatForm] = useState<CategoryMaster>({
    id: '',
    name: '',
    hsnCode: '4202',
    gstRate: 18,
    subCategories: [],
    description: '',
    isActive: true,
  })
  const [subCatInput, setSubCatInput] = useState('')

  // Material Form
  const [matForm, setMatForm] = useState<MaterialMaster>({
    id: '',
    name: '',
    category: 'Fabric',
    durabilityRating: 'High Tear-Resistance',
    isWaterResistant: true,
  })

  // Vendor Form
  const [venForm, setVenForm] = useState<VendorMaster>({
    id: '',
    name: '',
    contactPerson: '',
    phone: '',
    city: 'Nadiad',
    gstin: '',
    type: 'Brand Distributor',
    brandsSupplied: [],
  })
  const [brandSuppliedInput, setBrandSuppliedInput] = useState('')

  // Load all on open
  const reloadData = () => {
    setItems(getMasterItems())
    setBrands(getBrands())
    setCategories(getCategories())
    setMaterials(getMaterials())
    setVendors(getVendors())
  }

  useEffect(() => {
    if (open) {
      reloadData()
      setIsEditing(false)
      setSearch('')
    }
  }, [open])

  if (!open) return null

  // Handlers for Reset
  const handleResetDefaults = () => {
    if (confirm('Reset all master catalogs to N. Kumar The Bag Shop (Nadiad) default master data?')) {
      resetAllMastersToDefaults()
      reloadData()
      toast.success('All master records reset to Nadiad store defaults!')
    }
  }

  // ── SKU Item Master Handlers ──
  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault()
    if (!itemForm.sku.trim() || !itemForm.name.trim()) {
      toast.error('SKU Code and Name are required')
      return
    }
    const updated = saveMasterItem({
      ...itemForm,
      sku: itemForm.sku.trim().toUpperCase(),
    })
    setItems(updated)
    toast.success(`SKU Template "${itemForm.sku.toUpperCase()}" saved!`)
    setIsEditing(false)
  }

  const handleDeleteItem = (sku: string) => {
    if (confirm(`Delete master SKU ${sku}?`)) {
      const updated = deleteMasterItem(sku)
      setItems(updated)
      toast.info(`Deleted SKU ${sku}`)
    }
  }

  // ── Brand Handlers ──
  const handleSaveBrand = (e: React.FormEvent) => {
    e.preventDefault()
    if (!brandForm.name.trim()) {
      toast.error('Brand name is required')
      return
    }
    const id = brandForm.id || `brand-${Date.now()}`
    const updated = saveBrand({ ...brandForm, id })
    setBrands(updated)
    toast.success(`Brand "${brandForm.name}" saved!`)
    setIsEditing(false)
  }

  const handleDeleteBrand = (id: string, name: string) => {
    if (confirm(`Delete Brand "${name}"?`)) {
      const updated = deleteBrand(id)
      setBrands(updated)
      toast.info(`Brand "${name}" removed`)
    }
  }

  // ── Category Handlers ──
  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault()
    if (!catForm.name.trim()) {
      toast.error('Category name is required')
      return
    }
    const id = catForm.id || `cat-${Date.now()}`
    const updated = saveCategory({ ...catForm, id })
    setCategories(updated)
    toast.success(`Category "${catForm.name}" saved!`)
    setIsEditing(false)
  }

  const handleDeleteCategory = (id: string, name: string) => {
    if (confirm(`Delete Category "${name}"?`)) {
      const updated = deleteCategory(id)
      setCategories(updated)
      toast.info(`Category "${name}" removed`)
    }
  }

  // ── Material Handlers ──
  const handleSaveMaterial = (e: React.FormEvent) => {
    e.preventDefault()
    if (!matForm.name.trim()) {
      toast.error('Material name is required')
      return
    }
    const id = matForm.id || `mat-${Date.now()}`
    const updated = saveMaterial({ ...matForm, id })
    setMaterials(updated)
    toast.success(`Material "${matForm.name}" saved!`)
    setIsEditing(false)
  }

  const handleDeleteMaterial = (id: string, name: string) => {
    if (confirm(`Delete Material "${name}"?`)) {
      const updated = deleteMaterial(id)
      setMaterials(updated)
      toast.info(`Material "${name}" removed`)
    }
  }

  // ── Vendor Handlers ──
  const handleSaveVendor = (e: React.FormEvent) => {
    e.preventDefault()
    if (!venForm.name.trim()) {
      toast.error('Vendor/Supplier name is required')
      return
    }
    const id = venForm.id || `ven-${Date.now()}`
    const updated = saveVendor({ ...venForm, id })
    setVendors(updated)
    toast.success(`Vendor "${venForm.name}" saved!`)
    setIsEditing(false)
  }

  const handleDeleteVendor = (id: string, name: string) => {
    if (confirm(`Delete Vendor "${name}"?`)) {
      const updated = deleteVendor(id)
      setVendors(updated)
      toast.info(`Vendor "${name}" removed`)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-2 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-2xl border border-border bg-card p-3.5 sm:p-6 shadow-2xl my-auto animate-in fade-in zoom-in-95 duration-150 max-h-[94vh] flex flex-col">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-border gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-gold/15 text-gold-foreground font-bold shrink-0">
              <Database className="size-5.5 text-gold" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold font-serif text-foreground">
                  Master Management Center
                </h2>
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                  N. Kumar (Nadiad)
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Centralized database for SKUs, Brands, Categories, Materials, and Vendors.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={handleResetDefaults}
              className="h-8 text-[11px] gap-1 text-muted-foreground hover:text-foreground"
              title="Reset default master records"
            >
              <RefreshCw className="size-3" />
              Reset Defaults
            </Button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 border-b border-border pt-3 pb-2 overflow-x-auto shrink-0 scrollbar-none">
          {[
            { id: 'items', label: 'SKU Item Master', icon: Package, count: items.length },
            { id: 'brands', label: 'Brand Master', icon: Tag, count: brands.length },
            { id: 'categories', label: 'Category Master', icon: Layers, count: categories.length },
            { id: 'materials', label: 'Material & Specs', icon: Wrench, count: materials.length },
            { id: 'vendors', label: 'Vendors & Suppliers', icon: Truck, count: vendors.length },
          ].map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id as TabType)
                  setIsEditing(false)
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                <Icon className="size-3.5" />
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                    active
                      ? 'bg-primary-foreground/20 text-primary-foreground'
                      : 'bg-secondary text-muted-foreground'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Tab Content Container */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {/* ══════════════════════════════════════════════════════════
              TAB 1: SKU ITEM MASTER CATALOG
             ══════════════════════════════════════════════════════════ */}
          {activeTab === 'items' && (
            <>
              {!isEditing ? (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="relative w-full sm:w-80">
                      <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Search SKU code, name, category..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-9 pl-9 text-xs"
                      />
                    </div>
                    <Button
                      onClick={() => {
                        setItemForm({
                          sku: '',
                          name: '',
                          brand: 'N Kumar Originals',
                          category: 'Travel Bags & Trolleys',
                          defaultMrp: 4999,
                          defaultPrice: 2499,
                          material: 'Polycarbonate Hard-Shell (German Bayer Grade)',
                          capacity: '45L',
                          laptopSize: 'Up to 15.6 inch',
                          lockType: 'TSA Approved Combination Lock',
                          wheels: '4-Wheel 360° Silent Spinners',
                          waterResistance: 'Water Resistant',
                          warranty: '5 Years Workshop Warranty (Nadiad)',
                          defaultColors: ['#1F2937', '#8D6E63'],
                          badge: 'In-House Handcrafted',
                          description: '',
                          productSource: 'in-house',
                        })
                        setIsEditing(true)
                      }}
                      size="sm"
                      className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground w-full sm:w-auto"
                    >
                      <Plus className="size-3.5" />
                      Create Master SKU Template
                    </Button>
                  </div>

                  <div className="rounded-xl border border-border overflow-x-auto">
                    <table className="w-full min-w-[580px] text-left text-xs">
                      <thead className="bg-secondary/50 border-b border-border text-muted-foreground font-medium">
                        <tr>
                          <th className="py-2.5 px-3">SKU Code</th>
                          <th className="py-2.5 px-3">Product Name</th>
                          <th className="py-2.5 px-3">Source & Brand</th>
                          <th className="py-2.5 px-3">MRP / Price</th>
                          <th className="py-2.5 px-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {items
                          .filter(
                            (m) =>
                              m.sku.toLowerCase().includes(search.toLowerCase()) ||
                              m.name.toLowerCase().includes(search.toLowerCase()) ||
                              m.category.toLowerCase().includes(search.toLowerCase()) ||
                              m.brand.toLowerCase().includes(search.toLowerCase())
                          )
                          .map((item) => (
                            <tr key={item.sku} className="hover:bg-secondary/20 transition-colors">
                              <td className="py-3 px-3">
                                <span className="font-mono font-bold text-primary block">
                                  {item.sku}
                                </span>
                                <span className="text-[10px] text-muted-foreground">
                                  {item.category}
                                </span>
                              </td>
                              <td className="py-3 px-3">
                                <div className="font-semibold text-foreground">{item.name}</div>
                                <div className="text-[11px] text-muted-foreground line-clamp-1">
                                  {item.material} • {item.capacity}
                                </div>
                              </td>
                              <td className="py-3 px-3">
                                <span
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                    item.productSource === 'in-house' || item.brand === 'N Kumar Originals'
                                      ? 'bg-gold/15 text-gold-foreground border border-gold/30'
                                      : 'bg-primary/10 text-primary border border-primary/20'
                                  }`}
                                >
                                  {item.productSource === 'in-house' || item.brand === 'N Kumar Originals' ? (
                                    <Factory className="size-2.5" />
                                  ) : (
                                    <Store className="size-2.5" />
                                  )}
                                  {item.brand}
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
                                      Use
                                    </Button>
                                  )}
                                  <Button
                                    size="xs"
                                    variant="ghost"
                                    onClick={() => {
                                      setItemForm(item)
                                      setIsEditing(true)
                                    }}
                                    className="size-7 p-0 text-muted-foreground hover:text-foreground"
                                  >
                                    <Edit2 className="size-3.5" />
                                  </Button>
                                  <Button
                                    size="xs"
                                    variant="ghost"
                                    onClick={() => handleDeleteItem(item.sku)}
                                    className="size-7 p-0 text-destructive/70 hover:text-destructive hover:bg-destructive/10"
                                  >
                                    <Trash2 className="size-3.5" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                /* SKU Form */
                <form onSubmit={handleSaveItem} className="space-y-4 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-border">
                    <span className="font-bold text-foreground text-sm">
                      {itemForm.sku ? `Edit SKU Template (${itemForm.sku})` : 'Create New SKU Template'}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={() => setIsEditing(false)}
                    >
                      Back to List
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">SKU Code *</label>
                      <Input
                        required
                        placeholder="e.g. NK-TR-65"
                        value={itemForm.sku}
                        onChange={(e) => setItemForm({ ...itemForm, sku: e.target.value.toUpperCase() })}
                        className="h-9 text-xs font-mono font-bold"
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="font-medium text-foreground">Product Name *</label>
                      <Input
                        required
                        placeholder="e.g. Voyager 65cm Medium Check-in Spinner"
                        value={itemForm.name}
                        onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
                        className="h-9 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Brand</label>
                      <select
                        className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs"
                        value={itemForm.brand}
                        onChange={(e) => {
                          const b = brands.find((x) => x.name === e.target.value)
                          setItemForm({
                            ...itemForm,
                            brand: e.target.value,
                            productSource: b?.type === 'in-house' ? 'in-house' : 'traded',
                          })
                        }}
                      >
                        {brands.map((b) => (
                          <option key={b.id} value={b.name}>
                            {b.name} ({b.type === 'in-house' ? 'In-House' : 'Traded'})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Category</label>
                      <select
                        className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs"
                        value={itemForm.category}
                        onChange={(e) => setItemForm({ ...itemForm, category: e.target.value })}
                      >
                        {categories.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Product Source</label>
                      <select
                        className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs"
                        value={itemForm.productSource || 'in-house'}
                        onChange={(e) =>
                          setItemForm({ ...itemForm, productSource: e.target.value as 'in-house' | 'traded' })
                        }
                      >
                        <option value="in-house">🛠️ In-House Manufacturing (Nadiad)</option>
                        <option value="traded">🏷️ Multi-Brand Retail (Traded)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-secondary/30 p-3 rounded-xl border border-border">
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Default MRP (₹)</label>
                      <Input
                        type="number"
                        value={itemForm.defaultMrp}
                        onChange={(e) => setItemForm({ ...itemForm, defaultMrp: Number(e.target.value) })}
                        className="h-9 text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Default Price (₹)</label>
                      <Input
                        type="number"
                        value={itemForm.defaultPrice}
                        onChange={(e) => setItemForm({ ...itemForm, defaultPrice: Number(e.target.value) })}
                        className="h-9 text-xs font-bold text-primary"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Capacity / Size</label>
                      <Input
                        value={itemForm.capacity}
                        onChange={(e) => setItemForm({ ...itemForm, capacity: e.target.value })}
                        className="h-9 text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Material</label>
                      <select
                        className="w-full h-9 rounded-lg border border-border bg-background px-2 text-xs"
                        value={itemForm.material}
                        onChange={(e) => setItemForm({ ...itemForm, material: e.target.value })}
                      >
                        {materials.map((m) => (
                          <option key={m.id} value={m.name}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Lock Type</label>
                      <Input
                        value={itemForm.lockType}
                        onChange={(e) => setItemForm({ ...itemForm, lockType: e.target.value })}
                        className="h-9 text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Wheels Configuration</label>
                      <Input
                        value={itemForm.wheels}
                        onChange={(e) => setItemForm({ ...itemForm, wheels: e.target.value })}
                        className="h-9 text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Warranty Terms</label>
                      <Input
                        value={itemForm.warranty}
                        onChange={(e) => setItemForm({ ...itemForm, warranty: e.target.value })}
                        className="h-9 text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
                    <Button type="button" variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" size="sm" className="bg-primary text-primary-foreground">
                      Save SKU Template
                    </Button>
                  </div>
                </form>
              )}
            </>
          )}

          {/* ══════════════════════════════════════════════════════════
              TAB 2: BRAND MASTER
             ══════════════════════════════════════════════════════════ */}
          {activeTab === 'brands' && (
            <>
              {!isEditing ? (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-xs text-muted-foreground">
                      Manage In-House brands & Authorized Brand Partnerships
                    </div>
                    <Button
                      onClick={() => {
                        setBrandForm({
                          id: '',
                          name: '',
                          type: 'traded',
                          tagline: 'Authorized Luggage Dealer',
                          warrantyYears: 3,
                          origin: 'India',
                          isActive: true,
                        })
                        setIsEditing(true)
                      }}
                      size="sm"
                      className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground"
                    >
                      <Plus className="size-3.5" />
                      Add New Brand
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {brands.map((b) => (
                      <div
                        key={b.id}
                        className="rounded-xl border border-border bg-secondary/20 p-4 space-y-2.5 relative group hover:border-primary/40 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              b.type === 'in-house'
                                ? 'bg-gold/20 text-gold-foreground border border-gold/40'
                                : 'bg-primary/10 text-primary border border-primary/20'
                            }`}
                          >
                            {b.type === 'in-house' ? <Factory className="size-3" /> : <Store className="size-3" />}
                            {b.type === 'in-house' ? 'In-House Manufacturing' : 'Official Retail Brand'}
                          </span>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              type="button"
                              onClick={() => {
                                setBrandForm(b)
                                setIsEditing(true)
                              }}
                              className="p-1 text-muted-foreground hover:text-foreground"
                            >
                              <Edit2 className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteBrand(b.id, b.name)}
                              className="p-1 text-destructive/70 hover:text-destructive"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-bold text-foreground text-sm font-serif">{b.name}</h4>
                          <p className="text-[11px] text-muted-foreground">{b.tagline}</p>
                        </div>

                        <div className="pt-2 border-t border-border/60 flex items-center justify-between text-[10px] text-muted-foreground">
                          <span>Origin: {b.origin}</span>
                          <span className="font-medium text-foreground">
                            {b.warrantyYears} Year{b.warrantyYears > 1 ? 's' : ''} Warranty
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* Brand Form */
                <form onSubmit={handleSaveBrand} className="space-y-4 text-xs max-w-xl mx-auto">
                  <div className="flex items-center justify-between pb-2 border-b border-border">
                    <span className="font-bold text-foreground text-sm">
                      {brandForm.id ? `Edit Brand: ${brandForm.name}` : 'Add New Brand'}
                    </span>
                    <Button type="button" variant="ghost" size="xs" onClick={() => setIsEditing(false)}>
                      Back
                    </Button>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-foreground">Brand Name *</label>
                    <Input
                      required
                      placeholder="e.g. American Tourister / N Kumar Originals"
                      value={brandForm.name}
                      onChange={(e) => setBrandForm({ ...brandForm, name: e.target.value })}
                      className="h-9 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Brand Type</label>
                      <select
                        className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs"
                        value={brandForm.type}
                        onChange={(e) => setBrandForm({ ...brandForm, type: e.target.value as 'in-house' | 'traded' })}
                      >
                        <option value="in-house">In-House Manufacturing (Own Brand)</option>
                        <option value="traded">Third-Party Retail Partner (Traded)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Standard Warranty (Years)</label>
                      <Input
                        type="number"
                        min="0"
                        max="10"
                        value={brandForm.warrantyYears}
                        onChange={(e) => setBrandForm({ ...brandForm, warrantyYears: Number(e.target.value) })}
                        className="h-9 text-xs"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-foreground">Tagline / Badging</label>
                    <Input
                      placeholder="e.g. Official Authorized Retail Partner"
                      value={brandForm.tagline}
                      onChange={(e) => setBrandForm({ ...brandForm, tagline: e.target.value })}
                      className="h-9 text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-foreground">Origin / Workshop Location</label>
                    <Input
                      placeholder="e.g. Nadiad Workshop, Gujarat / India"
                      value={brandForm.origin}
                      onChange={(e) => setBrandForm({ ...brandForm, origin: e.target.value })}
                      className="h-9 text-xs"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
                    <Button type="button" variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" size="sm" className="bg-primary text-primary-foreground">
                      Save Brand
                    </Button>
                  </div>
                </form>
              )}
            </>
          )}

          {/* ══════════════════════════════════════════════════════════
              TAB 3: CATEGORY MASTER
             ══════════════════════════════════════════════════════════ */}
          {activeTab === 'categories' && (
            <>
              {!isEditing ? (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-xs text-muted-foreground">
                      Category structure with HSN Codes and GST tax slab configurations
                    </div>
                    <Button
                      onClick={() => {
                        setCatForm({
                          id: '',
                          name: '',
                          hsnCode: '4202',
                          gstRate: 18,
                          subCategories: [],
                          description: '',
                          isActive: true,
                        })
                        setIsEditing(true)
                      }}
                      size="sm"
                      className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground"
                    >
                      <Plus className="size-3.5" />
                      Add New Category
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {categories.map((c) => (
                      <div
                        key={c.id}
                        className="rounded-xl border border-border bg-secondary/20 p-4 space-y-2 relative group hover:border-primary/40 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-foreground text-sm flex items-center gap-1.5">
                            <Layers className="size-4 text-primary" />
                            {c.name}
                          </span>
                          <div className="flex items-center gap-1">
                            <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] font-mono font-bold text-primary">
                              HSN: {c.hsnCode} ({c.gstRate}% GST)
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setCatForm(c)
                                setIsEditing(true)
                              }}
                              className="p-1 text-muted-foreground hover:text-foreground"
                            >
                              <Edit2 className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteCategory(c.id, c.name)}
                              className="p-1 text-destructive/70 hover:text-destructive"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </div>
                        </div>

                        <p className="text-[11px] text-muted-foreground">{c.description}</p>

                        <div className="flex flex-wrap gap-1 pt-1">
                          {c.subCategories.map((sc, i) => (
                            <span
                              key={i}
                              className="rounded-md border border-border/70 bg-card px-2 py-0.5 text-[10px] text-foreground font-medium"
                            >
                              {sc}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* Category Form */
                <form onSubmit={handleSaveCategory} className="space-y-4 text-xs max-w-xl mx-auto">
                  <div className="flex items-center justify-between pb-2 border-b border-border">
                    <span className="font-bold text-foreground text-sm">
                      {catForm.id ? `Edit Category: ${catForm.name}` : 'Add New Category'}
                    </span>
                    <Button type="button" variant="ghost" size="xs" onClick={() => setIsEditing(false)}>
                      Back
                    </Button>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-foreground">Category Name *</label>
                    <Input
                      required
                      placeholder="e.g. Travel Bags & Trolleys"
                      value={catForm.name}
                      onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                      className="h-9 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">HSN Code</label>
                      <Input
                        required
                        placeholder="e.g. 4202"
                        value={catForm.hsnCode}
                        onChange={(e) => setCatForm({ ...catForm, hsnCode: e.target.value })}
                        className="h-9 text-xs font-mono"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">GST Rate (%)</label>
                      <select
                        className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs"
                        value={catForm.gstRate}
                        onChange={(e) => setCatForm({ ...catForm, gstRate: Number(e.target.value) })}
                      >
                        <option value={18}>18% (Standard Luggage & Bags)</option>
                        <option value={12}>12% (School Bags / Concessional)</option>
                        <option value={5}>5% (Special / Basic)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-foreground">Description</label>
                    <textarea
                      rows={2}
                      placeholder="Describe category use-cases..."
                      value={catForm.description}
                      onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
                      className="w-full rounded-lg border border-border bg-background p-2.5 text-xs text-foreground"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-foreground">Subcategories (e.g. Cabin 55cm, Check-in 75cm)</label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Type subcategory and press Add"
                        value={subCatInput}
                        onChange={(e) => setSubCatInput(e.target.value)}
                        className="h-9 text-xs flex-1"
                      />
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          if (subCatInput.trim()) {
                            setCatForm({
                              ...catForm,
                              subCategories: [...catForm.subCategories, subCatInput.trim()],
                            })
                            setSubCatInput('')
                          }
                        }}
                      >
                        Add
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {catForm.subCategories.map((sc, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-[11px]"
                        >
                          {sc}
                          <button
                            type="button"
                            onClick={() =>
                              setCatForm({
                                ...catForm,
                                subCategories: catForm.subCategories.filter((_, idx) => idx !== i),
                              })
                            }
                            className="text-muted-foreground hover:text-destructive"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
                    <Button type="button" variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" size="sm" className="bg-primary text-primary-foreground">
                      Save Category
                    </Button>
                  </div>
                </form>
              )}
            </>
          )}

          {/* ══════════════════════════════════════════════════════════
              TAB 4: MATERIAL MASTER
             ══════════════════════════════════════════════════════════ */}
          {activeTab === 'materials' && (
            <>
              {!isEditing ? (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-xs text-muted-foreground">
                      Fabric, Leather, Hard-shell, and hardware specifications
                    </div>
                    <Button
                      onClick={() => {
                        setMatForm({
                          id: '',
                          name: '',
                          category: 'Fabric',
                          durabilityRating: 'Heavy Duty',
                          isWaterResistant: true,
                        })
                        setIsEditing(true)
                      }}
                      size="sm"
                      className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground"
                    >
                      <Plus className="size-3.5" />
                      Add Material
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {materials.map((m) => (
                      <div
                        key={m.id}
                        className="rounded-xl border border-border bg-secondary/20 p-4 space-y-2 relative group hover:border-primary/40 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                            {m.category}
                          </span>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              type="button"
                              onClick={() => {
                                setMatForm(m)
                                setIsEditing(true)
                              }}
                              className="p-1 text-muted-foreground hover:text-foreground"
                            >
                              <Edit2 className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteMaterial(m.id, m.name)}
                              className="p-1 text-destructive/70 hover:text-destructive"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </div>
                        </div>

                        <h4 className="font-semibold text-foreground text-xs leading-snug">{m.name}</h4>
                        <div className="text-[11px] text-muted-foreground flex items-center justify-between pt-1">
                          <span>{m.durabilityRating}</span>
                          <span>{m.isWaterResistant ? '💧 Water Resistant' : '🚫 Non-Waterproof'}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* Material Form */
                <form onSubmit={handleSaveMaterial} className="space-y-4 text-xs max-w-xl mx-auto">
                  <div className="flex items-center justify-between pb-2 border-b border-border">
                    <span className="font-bold text-foreground text-sm">
                      {matForm.id ? `Edit Material: ${matForm.name}` : 'Add Material'}
                    </span>
                    <Button type="button" variant="ghost" size="xs" onClick={() => setIsEditing(false)}>
                      Back
                    </Button>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-foreground">Material Name *</label>
                    <Input
                      required
                      placeholder="e.g. Polycarbonate Bayer Hard-Shell"
                      value={matForm.name}
                      onChange={(e) => setMatForm({ ...matForm, name: e.target.value })}
                      className="h-9 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Material Group</label>
                      <select
                        className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs"
                        value={matForm.category}
                        onChange={(e) =>
                          setMatForm({
                            ...matForm,
                            category: e.target.value as 'Hard-Shell' | 'Fabric' | 'Leather' | 'Hardware',
                          })
                        }
                      >
                        <option value="Hard-Shell">Hard-Shell (PC / ABS)</option>
                        <option value="Leather">Genuine / Full-Grain Leather</option>
                        <option value="Fabric">Textile / Polyester / Nylon</option>
                        <option value="Hardware">Hardware / Locks / Spinners</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Durability Class</label>
                      <Input
                        placeholder="e.g. Heavy Duty (Unbreakable Flex)"
                        value={matForm.durabilityRating}
                        onChange={(e) => setMatForm({ ...matForm, durabilityRating: e.target.value })}
                        className="h-9 text-xs"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={matForm.isWaterResistant}
                      onChange={(e) => setMatForm({ ...matForm, isWaterResistant: e.target.checked })}
                      className="size-4 rounded text-primary"
                    />
                    <span className="font-medium text-foreground">Water Resistant / Repellent Finish</span>
                  </label>

                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
                    <Button type="button" variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" size="sm" className="bg-primary text-primary-foreground">
                      Save Material
                    </Button>
                  </div>
                </form>
              )}
            </>
          )}

          {/* ══════════════════════════════════════════════════════════
              TAB 5: VENDOR / SUPPLIER MASTER
             ══════════════════════════════════════════════════════════ */}
          {activeTab === 'vendors' && (
            <>
              {!isEditing ? (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-xs text-muted-foreground">
                      Authorized Brand Distributors & In-House Raw Material Vendors
                    </div>
                    <Button
                      onClick={() => {
                        setVenForm({
                          id: '',
                          name: '',
                          contactPerson: '',
                          phone: '',
                          city: 'Nadiad',
                          gstin: '',
                          type: 'Brand Distributor',
                          brandsSupplied: [],
                        })
                        setIsEditing(true)
                      }}
                      size="sm"
                      className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground"
                    >
                      <Plus className="size-3.5" />
                      Add Vendor / Supplier
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {vendors.map((v) => (
                      <div
                        key={v.id}
                        className="rounded-xl border border-border bg-secondary/20 p-4 space-y-2 relative group hover:border-primary/40 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              v.type === 'Brand Distributor'
                                ? 'bg-primary/10 text-primary'
                                : 'bg-gold/15 text-gold-foreground'
                            }`}
                          >
                            <Building2 className="size-3" />
                            {v.type}
                          </span>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              type="button"
                              onClick={() => {
                                setVenForm(v)
                                setIsEditing(true)
                              }}
                              className="p-1 text-muted-foreground hover:text-foreground"
                            >
                              <Edit2 className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteVendor(v.id, v.name)}
                              className="p-1 text-destructive/70 hover:text-destructive"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-bold text-foreground text-sm">{v.name}</h4>
                          <p className="text-[11px] text-muted-foreground">
                            Contact: {v.contactPerson} ({v.phone}) • {v.city}
                          </p>
                          {v.gstin && (
                            <p className="text-[10px] font-mono text-muted-foreground mt-0.5">
                              GSTIN: {v.gstin}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-1 pt-1">
                          {v.brandsSupplied.map((b, i) => (
                            <span
                              key={i}
                              className="rounded bg-card border border-border/60 px-2 py-0.5 text-[10px] text-foreground font-medium"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* Vendor Form */
                <form onSubmit={handleSaveVendor} className="space-y-4 text-xs max-w-xl mx-auto">
                  <div className="flex items-center justify-between pb-2 border-b border-border">
                    <span className="font-bold text-foreground text-sm">
                      {venForm.id ? `Edit Vendor: ${venForm.name}` : 'Add New Vendor / Supplier'}
                    </span>
                    <Button type="button" variant="ghost" size="xs" onClick={() => setIsEditing(false)}>
                      Back
                    </Button>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-foreground">Vendor / Company Name *</label>
                    <Input
                      required
                      placeholder="e.g. VIP Industries Western Hub / Apex Zip Corp"
                      value={venForm.name}
                      onChange={(e) => setVenForm({ ...venForm, name: e.target.value })}
                      className="h-9 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Contact Person</label>
                      <Input
                        placeholder="e.g. Mukeshbhai Shah"
                        value={venForm.contactPerson}
                        onChange={(e) => setVenForm({ ...venForm, contactPerson: e.target.value })}
                        className="h-9 text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Phone Number</label>
                      <Input
                        placeholder="e.g. +91 98250 11223"
                        value={venForm.phone}
                        onChange={(e) => setVenForm({ ...venForm, phone: e.target.value })}
                        className="h-9 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">Supplier Type</label>
                      <select
                        className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs"
                        value={venForm.type}
                        onChange={(e) =>
                          setVenForm({
                            ...venForm,
                            type: e.target.value as 'Brand Distributor' | 'Raw Material Supplier',
                          })
                        }
                      >
                        <option value="Brand Distributor">Brand Distributor (Luggage)</option>
                        <option value="Raw Material Supplier">Raw Material Supplier (In-House)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">City / Region</label>
                      <Input
                        placeholder="e.g. Nadiad / Ahmedabad"
                        value={venForm.city}
                        onChange={(e) => setVenForm({ ...venForm, city: e.target.value })}
                        className="h-9 text-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-medium text-foreground">GSTIN</label>
                      <Input
                        placeholder="e.g. 24AAACV1234F1Z8"
                        value={venForm.gstin}
                        onChange={(e) => setVenForm({ ...venForm, gstin: e.target.value.toUpperCase() })}
                        className="h-9 text-xs font-mono uppercase"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-foreground">Brands / Items Supplied</label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="e.g. VIP, Skybags, Raw Leather, Zippers"
                        value={brandSuppliedInput}
                        onChange={(e) => setBrandSuppliedInput(e.target.value)}
                        className="h-9 text-xs flex-1"
                      />
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          if (brandSuppliedInput.trim()) {
                            setVenForm({
                              ...venForm,
                              brandsSupplied: [...venForm.brandsSupplied, brandSuppliedInput.trim()],
                            })
                            setBrandSuppliedInput('')
                          }
                        }}
                      >
                        Add
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {venForm.brandsSupplied.map((b, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-[11px]"
                        >
                          {b}
                          <button
                            type="button"
                            onClick={() =>
                              setVenForm({
                                ...venForm,
                                brandsSupplied: venForm.brandsSupplied.filter((_, idx) => idx !== i),
                              })
                            }
                            className="text-muted-foreground hover:text-destructive"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
                    <Button type="button" variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" size="sm" className="bg-primary text-primary-foreground">
                      Save Vendor
                    </Button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>

        {/* Modal Bottom Footer */}
        <div className="pt-3 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-muted-foreground shrink-0">
          <span>⚡ Changes are synced instantly with the Add Product and Catalog modules.</span>
          <Button variant="outline" size="xs" onClick={onClose} className="self-end sm:self-auto">
            Close Master Center
          </Button>
        </div>
      </div>
    </div>
  )
}
