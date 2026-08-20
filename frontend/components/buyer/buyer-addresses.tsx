'use client'

import { useState } from 'react'
import { Plus, MapPin, Building, Home, Store, Check, Trash2, Edit2, Phone, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BuyerAddress, getBuyerAddresses, saveBuyerAddress, deleteBuyerAddress } from '@/lib/auth-store'
import { toast } from 'sonner'

export function BuyerAddresses() {
  const [addresses, setAddresses] = useState<BuyerAddress[]>(getBuyerAddresses())
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingAddr, setEditingAddr] = useState<BuyerAddress | null>(null)

  const [form, setForm] = useState<BuyerAddress>({
    id: '',
    title: 'Home',
    fullName: '',
    phone: '',
    street: '',
    city: 'Nadiad',
    state: 'Gujarat',
    pincode: '387001',
    isDefault: false,
  })

  const openCreate = () => {
    setForm({
      id: '',
      title: 'Home',
      fullName: '',
      phone: '',
      street: '',
      city: 'Nadiad',
      state: 'Gujarat',
      pincode: '387001',
      isDefault: false,
    })
    setEditingAddr(null)
    setIsModalOpen(true)
  }

  const openEdit = (addr: BuyerAddress) => {
    setForm(addr)
    setEditingAddr(addr)
    setIsModalOpen(true)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.fullName.trim() || !form.phone.trim() || !form.street.trim()) {
      toast.error('Please fill in all required fields')
      return
    }

    const id = form.id || `addr-${Date.now()}`
    const updated = saveBuyerAddress({ ...form, id })
    setAddresses(updated)
    toast.success(`Address "${form.title}" saved successfully!`)
    setIsModalOpen(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Delete this address?')) {
      const updated = deleteBuyerAddress(id)
      setAddresses(updated)
      toast.info('Address removed')
    }
  }

  const handleSetDefault = (addr: BuyerAddress) => {
    const updated = addresses.map((a) => ({
      ...a,
      isDefault: a.id === addr.id,
    }))
    setAddresses(updated)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('nkumar_buyer_addresses_v1', JSON.stringify(updated))
    }
    toast.success(`Set "${addr.title}" as your primary delivery address`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Saved Delivery Addresses
          </h2>
          <p className="text-xs text-muted-foreground">
            Manage doorstep shipping destinations and local showroom pickup.
          </p>
        </div>

        <Button
          size="sm"
          onClick={openCreate}
          className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground font-semibold"
        >
          <Plus className="size-3.5" />
          Add New Address
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {addresses.map((addr) => {
          const Icon =
            addr.title === 'Office'
              ? Building
              : addr.title === 'Store Pickup'
              ? Store
              : Home
          return (
            <div
              key={addr.id}
              className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between space-y-3 transition-all relative ${
                addr.isDefault
                  ? 'border-primary/50 bg-primary/5 shadow-xs'
                  : 'border-border bg-card hover:border-primary/30'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                    <Icon className="size-3.5 text-primary" />
                    {addr.title}
                  </span>

                  {addr.isDefault ? (
                    <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                      <Check className="size-2.5" />
                      Default
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSetDefault(addr)}
                      className="text-[11px] font-semibold text-primary hover:underline"
                    >
                      Set Default
                    </button>
                  )}
                </div>

                <div className="text-xs space-y-1">
                  <div className="font-semibold text-foreground">{addr.fullName}</div>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">
                    {addr.street}
                  </p>
                  <div className="text-muted-foreground text-[11px]">
                    {addr.city}, {addr.state} – {addr.pincode}
                  </div>
                  <div className="text-muted-foreground text-[11px] flex items-center gap-1 pt-0.5">
                    <Phone className="size-3 text-primary" />
                    {addr.phone}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-border flex items-center justify-end gap-2 text-xs">
                <Button
                  size="xs"
                  variant="ghost"
                  onClick={() => openEdit(addr)}
                  className="h-7 text-[11px] gap-1 text-muted-foreground hover:text-foreground"
                >
                  <Edit2 className="size-3" />
                  Edit
                </Button>
                {!addr.isDefault && (
                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => handleDelete(addr.id)}
                    className="h-7 text-[11px] gap-1 text-destructive/70 hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="size-3" />
                    Delete
                  </Button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Address Edit/Create Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-2xl my-auto animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <h3 className="font-bold font-serif text-base text-foreground">
                {editingAddr ? 'Edit Address' : 'Add New Delivery Address'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-muted-foreground hover:text-foreground"
              >
                <X className="size-4.5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-3.5 text-xs">
              <div className="grid grid-cols-3 gap-2">
                {(['Home', 'Office', 'Store Pickup'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setForm({ ...form, title: t })}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all ${
                      form.title === t
                        ? 'border-primary bg-primary text-primary-foreground font-bold'
                        : 'border-border bg-secondary/40 text-muted-foreground hover:bg-secondary'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-foreground">Recipient Name *</label>
                  <Input
                    required
                    placeholder="e.g. Jignesh Patel"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-foreground">Mobile Number *</label>
                  <Input
                    required
                    placeholder="e.g. +91 98250 99887"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Street Address / House No. *</label>
                <Input
                  required
                  placeholder="e.g. B-402, Shivam Residency, College Road"
                  value={form.street}
                  onChange={(e) => setForm({ ...form, street: e.target.value })}
                  className="h-9 text-xs"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="font-semibold text-foreground">City</label>
                  <Input
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-foreground">State</label>
                  <Input
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-foreground">Pincode</label>
                  <Input
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    className="h-9 text-xs font-mono"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isDefault}
                  onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
                  className="size-4 rounded text-primary"
                />
                <span className="font-medium text-foreground text-xs">
                  Set as primary default shipping address
                </span>
              </label>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="bg-primary text-primary-foreground font-semibold">
                  Save Address
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
