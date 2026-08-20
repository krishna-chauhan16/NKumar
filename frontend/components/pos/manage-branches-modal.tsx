'use client'

import { useState, useEffect } from 'react'
import { Dialog } from '@base-ui/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Branch, getBranches, saveBranch, deleteBranch } from '@/lib/pos-store'
import { Building2, Check, Edit2, MapPin, Phone, Plus, Store, Trash2, User, X } from 'lucide-react'
import { toast } from 'sonner'

export function ManageBranchesModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [branches, setBranches] = useState<Branch[]>([])
  const [isAdding, setIsAdding] = useState(false)
  const [editingBranchId, setEditingBranchId] = useState<string | null>(null)

  // Form State
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [tagline, setTagline] = useState('Retail Showroom & Bag Depot')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('Nadiad')
  const [pincode, setPincode] = useState('387001')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [gstin, setGstin] = useState('24AAAFN1234F1Z5')
  const [managerName, setManagerName] = useState('')

  const reload = () => {
    setBranches(getBranches())
  }

  useEffect(() => {
    reload()
    window.addEventListener('nkumar_branches_updated', reload)
    return () => window.removeEventListener('nkumar_branches_updated', reload)
  }, [])

  const resetForm = () => {
    setName('')
    setCode(`B${branches.length + 1}`)
    setTagline('Retail Showroom & Bag Depot')
    setAddress('')
    setCity('Nadiad')
    setPincode('387001')
    setPhone('')
    setEmail('')
    setGstin('24AAAFN1234F1Z5')
    setManagerName('')
    setIsAdding(false)
    setEditingBranchId(null)
  }

  const handleStartAdd = () => {
    resetForm()
    setIsAdding(true)
  }

  const handleStartEdit = (b: Branch) => {
    setName(b.name)
    setCode(b.code)
    setTagline(b.tagline || '')
    setAddress(b.address)
    setCity(b.city)
    setPincode(b.pincode)
    setPhone(b.phone)
    setEmail(b.email || '')
    setGstin(b.gstin)
    setManagerName(b.managerName)
    setEditingBranchId(b.id)
    setIsAdding(true)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !code.trim() || !address.trim() || !phone.trim()) {
      toast.error('Please fill in all required branch details (Name, Code, Address, Phone)!')
      return
    }

    try {
      const saved = saveBranch({
        id: editingBranchId || undefined,
        code: code.trim().toUpperCase(),
        name: name.trim(),
        tagline: tagline.trim(),
        address: address.trim(),
        city: city.trim(),
        pincode: pincode.trim(),
        phone: phone.trim(),
        email: email.trim(),
        gstin: gstin.trim().toUpperCase(),
        managerName: managerName.trim() || 'Store Manager',
      })

      toast.success(`Branch "${saved.name}" saved successfully!`)
      resetForm()
    } catch (err) {
      toast.error('Error saving branch.')
    }
  }

  const handleDelete = (branchId: string, branchName: string) => {
    if (branches.length <= 1) {
      toast.error('Cannot delete the primary showroom branch!')
      return
    }
    const success = deleteBranch(branchId)
    if (success) {
      toast.success(`Branch "${branchName}" removed.`)
    } else {
      toast.error('Unable to delete branch.')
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
                <Building2 className="size-5" />
              </span>
              <div>
                <Dialog.Title className="text-lg font-bold font-serif tracking-tight text-foreground">
                  Branch & Outlet Management
                </Dialog.Title>
                <Dialog.Description className="text-xs text-muted-foreground">
                  Add, edit, or configure your physical showrooms & workshop locations.
                </Dialog.Description>
              </div>
            </div>
            <Dialog.Close className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted cursor-pointer">
              ✕
            </Dialog.Close>
          </div>

          <div className="space-y-4 pt-4 text-xs font-sans">
            {/* Top Action Bar */}
            <div className="flex items-center justify-between">
              <span className="font-bold text-foreground text-sm">
                Active Locations ({branches.length})
              </span>
              {!isAdding && (
                <Button
                  size="sm"
                  onClick={handleStartAdd}
                  className="h-9 gap-1.5 bg-primary text-primary-foreground font-bold rounded-xl shadow-xs cursor-pointer"
                >
                  <Plus className="size-4" />
                  Add New Branch
                </Button>
              )}
            </div>

            {/* ── FORM: ADD / EDIT BRANCH ── */}
            {isAdding && (
              <form onSubmit={handleSave} className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-4 space-y-3.5 animate-in fade-in duration-150">
                <div className="flex items-center justify-between border-b border-primary/20 pb-2">
                  <span className="font-bold text-primary text-sm flex items-center gap-1.5">
                    <Store className="size-4" />
                    {editingBranchId ? 'Edit Branch Details' : 'Add New Physical Store / Branch'}
                  </span>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-xs text-muted-foreground hover:text-foreground font-semibold"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="font-bold text-foreground">Branch Name *</label>
                    <Input
                      required
                      placeholder="e.g. N. Kumar Showroom (Anand Outlet)"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-9.5 text-xs bg-background font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-foreground">Branch Code *</label>
                    <Input
                      required
                      placeholder="B3 / AND"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="h-9.5 text-xs font-mono font-bold bg-background uppercase"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-foreground">Full Address *</label>
                  <Input
                    required
                    placeholder="Shop No, Complex Name, Street / Landmark"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="h-9.5 text-xs bg-background"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-foreground">City *</label>
                    <Input
                      required
                      placeholder="Nadiad"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="h-9 text-xs bg-background"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-foreground">Pincode *</label>
                    <Input
                      required
                      placeholder="387001"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="h-9 text-xs bg-background"
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <label className="font-bold text-foreground">Phone Number *</label>
                    <Input
                      required
                      placeholder="+91 98250 99887"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="h-9 text-xs bg-background font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-foreground">Store Manager Name</label>
                    <Input
                      placeholder="e.g. Rajeshbhai Patel"
                      value={managerName}
                      onChange={(e) => setManagerName(e.target.value)}
                      className="h-9 text-xs bg-background"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-foreground">GSTIN (Optional)</label>
                    <Input
                      placeholder="24AAAFN1234F1Z5"
                      value={gstin}
                      onChange={(e) => setGstin(e.target.value)}
                      className="h-9 text-xs font-mono bg-background uppercase"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" size="sm" onClick={resetForm}>
                    Cancel
                  </Button>
                  <Button type="submit" size="sm" className="h-9 px-4 bg-primary text-primary-foreground font-bold rounded-xl shadow-xs">
                    <Check className="size-4" />
                    {editingBranchId ? 'Update Branch' : 'Save New Branch'}
                  </Button>
                </div>
              </form>
            )}

            {/* ── BRANCHES LIST CARDS ── */}
            <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
              {branches.map((b) => (
                <div
                  key={b.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl border-2 border-border bg-card p-3.5 shadow-2xs hover:border-primary/40 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold shrink-0 mt-0.5">
                      <Store className="size-5" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-foreground text-sm">{b.name}</h4>
                        <span className="font-mono text-[10px] font-bold bg-secondary px-1.5 py-0.5 rounded text-primary">
                          {b.code}
                        </span>
                        {b.isPrimary && (
                          <span className="rounded-full bg-emerald-500/10 text-emerald-700 font-bold text-[9px] px-2 py-0.2">
                            Primary Flagship
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{b.address}, {b.city} - {b.pincode}</p>
                      <div className="flex items-center gap-3 text-[10px] text-muted-foreground mt-1 font-medium">
                        <span className="flex items-center gap-1">
                          <Phone className="size-3 text-primary" /> {b.phone}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="size-3 text-primary" /> Manager: {b.managerName}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 self-end sm:self-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStartEdit(b)}
                      className="h-8 px-2.5 text-xs font-semibold gap-1 rounded-lg hover:bg-secondary cursor-pointer"
                    >
                      <Edit2 className="size-3.5" /> Edit
                    </Button>
                    {!b.isPrimary && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(b.id, b.name)}
                        className="h-8 px-2 text-xs text-destructive border-destructive/30 hover:bg-destructive/10 rounded-lg cursor-pointer"
                        title="Delete Branch"
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end pt-3 border-t border-border">
              <Button size="sm" onClick={onClose} className="rounded-xl font-bold">
                Done
              </Button>
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
