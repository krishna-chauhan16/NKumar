'use client'

import { useState, useEffect } from 'react'
import {
  PosProductItem,
  PosCartItem,
  PosCustomer,
  PosOrder,
  getPosProducts,
  getActiveBranch,
  getBranchDetails,
  createPosOrder,
  getStockForBranch,
} from '@/lib/pos-store'
import {
  ArrowRight,
  Barcode,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  Delete,
  IndianRupee,
  Minus,
  Package,
  Plus,
  QrCode,
  Receipt,
  RotateCcw,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  Trash2,
  User,
  Wallet,
  X,
  Phone,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog } from '@base-ui/react'
import { BarcodeScanner } from './barcode-scanner'
import { BranchSwitcher } from './branch-switcher'
import { PosInvoiceModal } from './pos-invoice-modal'
import { toast } from 'sonner'

import { getActiveUser, isMasterAdmin, getUserBranch } from '@/lib/auth-store'

export function PosTerminal() {
  const [products, setProducts] = useState<PosProductItem[]>([])
  const [activeBranchId, setActiveBranchId] = useState<string>('B1')
  const [categoryFilter, setCategoryFilter] = useState('ALL')
  const [searchQuery, setSearchQuery] = useState('')

  // Cart State
  const [cart, setCart] = useState<PosCartItem[]>([])

  // Customer State
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerName, setCustomerName] = useState('')

  // Payment Modal State
  const [paymentModalOpen, setPaymentModalOpen] = useState(false)
  const [paymentMode, setPaymentMode] = useState<'Cash' | 'UPI' | 'Card'>('Cash')
  const [cashTendered, setCashTendered] = useState<string>('')
  const [upiReference, setUpiReference] = useState('')

  // Completed Order / Invoice Modal
  const [completedOrder, setCompletedOrder] = useState<PosOrder | null>(null)
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false)

  const reloadData = () => {
    setProducts(getPosProducts())
    const user = getActiveUser()
    const assigned = getUserBranch(user)
    if (assigned) {
      setActiveBranchId(assigned)
    } else {
      const b = getActiveBranch()
      setActiveBranchId(b === 'ALL' ? 'B1' : b)
    }
  }

  useEffect(() => {
    reloadData()
    window.addEventListener('nkumar_pos_products_updated', reloadData)
    window.addEventListener('nkumar_branch_changed', reloadData)
    window.addEventListener('auth_state_changed', reloadData)

    return () => {
      window.removeEventListener('nkumar_pos_products_updated', reloadData)
      window.removeEventListener('nkumar_branch_changed', reloadData)
      window.removeEventListener('auth_state_changed', reloadData)
    }
  }, [])

  const currentBranch = getBranchDetails(activeBranchId)
  const categories = ['ALL', ...Array.from(new Set(products.map((p) => p.category)))]

  // Filter Catalog
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.includes(searchQuery)
    const matchesCat = categoryFilter === 'ALL' || p.category === categoryFilter
    return matchesSearch && matchesCat
  })

  // ── CART OPERATIONS ──

  const addToCart = (product: PosProductItem) => {
    const branchStock = activeBranchId === 'B1' ? product.b1Stock : product.b2Stock
    if (branchStock <= 0) {
      toast.error(`Out of stock at ${currentBranch.name}! Available in Branch 2: ${product.b2Stock} bags.`)
      return
    }

    const existingIndex = cart.findIndex((item) => item.product.id === product.id)
    if (existingIndex !== -1) {
      const currentQty = cart[existingIndex].quantity
      if (currentQty + 1 > branchStock) {
        toast.error(`Only ${branchStock} units available at this branch!`)
        return
      }
      updateQuantity(product.id, currentQty + 1)
    } else {
      const unitPrice = product.price
      const discountPercent = 0
      const discountAmount = 0
      const taxableAmount = unitPrice / (1 + product.gstRate / 100)
      const taxAmount = unitPrice - taxableAmount
      const lineTotal = unitPrice

      const newItem: PosCartItem = {
        product,
        quantity: 1,
        unitPrice,
        discountPercent,
        discountAmount,
        taxAmount,
        lineTotal,
      }
      setCart([...cart, newItem])
      toast.success(`Added ${product.sku} to cart`)
    }
  }

  const updateQuantity = (productId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(productId)
      return
    }
    const product = products.find((p) => p.id === productId)
    if (!product) return

    const branchStock = activeBranchId === 'B1' ? product.b1Stock : product.b2Stock
    if (newQty > branchStock) {
      toast.error(`Cannot add more than ${branchStock} available units!`)
      return
    }

    setCart(
      cart.map((item) => {
        if (item.product.id === productId) {
          const discountAmount = (item.unitPrice * newQty * item.discountPercent) / 100
          const lineTotal = item.unitPrice * newQty - discountAmount
          const taxable = lineTotal / (1 + item.product.gstRate / 100)
          return {
            ...item,
            quantity: newQty,
            discountAmount,
            taxAmount: lineTotal - taxable,
            lineTotal,
          }
        }
        return item
      })
    )
  }

  const removeFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.product.id !== productId))
  }

  const clearCart = () => {
    setCart([])
  }

  // ── CART TOTALS ──
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
  const totalDiscount = cart.reduce((sum, item) => sum + item.discountAmount, 0)
  const taxableAmount = cart.reduce((sum, item) => sum + (item.lineTotal - item.taxAmount), 0)
  const totalTax = cart.reduce((sum, item) => sum + item.taxAmount, 0)
  const cgst = totalTax / 2
  const sgst = totalTax / 2
  const totalAmount = subtotal - totalDiscount
  const grandTotal = Math.round(totalAmount)
  const roundOff = grandTotal - totalAmount

  // ── CHECKOUT ──
  const handleOpenPayment = () => {
    if (cart.length === 0) {
      toast.error('Please scan or select bags to add to cart!')
      return
    }
    setCashTendered(String(grandTotal))
    setPaymentModalOpen(true)
  }

  const handleCompleteOrder = () => {
    const customer: PosCustomer = {
      name: customerName.trim() || 'Walk-in Retail Buyer',
      phone: customerPhone.trim() || '9825099887',
    }

    const order = createPosOrder({
      branchId: activeBranchId,
      branchName: currentBranch.name,
      customer,
      items: cart,
      subtotal,
      totalDiscount,
      taxableAmount,
      cgst,
      sgst,
      totalAmount,
      roundOff,
      grandTotal,
      paymentMode,
      cashTendered: paymentMode === 'Cash' ? parseFloat(cashTendered) || grandTotal : undefined,
      changeDue:
        paymentMode === 'Cash'
          ? Math.max(0, (parseFloat(cashTendered) || grandTotal) - grandTotal)
          : undefined,
      upiReference: paymentMode === 'UPI' ? upiReference || 'UPI-SCAN-SUCCESS' : undefined,
      cashierName: currentBranch.managerName,
      status: 'Completed',
    })

    setCompletedOrder(order)
    setPaymentModalOpen(false)
    setInvoiceModalOpen(true)
    clearCart()
    setCustomerName('')
    setCustomerPhone('')
    toast.success(`Invoice generated successfully: ${order.invoiceNumber}!`)
  }

  const handleQuickCash = (amount: number) => {
    setCashTendered(String(amount))
  }

  return (
    <div className="space-y-4 font-sans">
      {/* ── 1. Top Header Bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-primary/20 bg-card p-3 sm:p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-serif font-bold text-lg shadow-sm">
            NK
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif font-bold text-foreground text-base sm:text-lg">
                POS Billing Terminal
              </h2>
              <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                ● Counter Active
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Current Location: <strong className="text-foreground">{currentBranch.name}</strong> · Cashier: <strong>{currentBranch.managerName}</strong>
            </p>
          </div>
        </div>

        {/* Branch Selector & Reset Cart */}
        <div className="flex items-center gap-2">
          <BranchSwitcher showAllOption={false} />
          {cart.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearCart}
              className="h-9 gap-1.5 text-xs text-destructive border-destructive/30 hover:bg-destructive/10 font-bold cursor-pointer"
            >
              <RotateCcw className="size-3.5" />
              Reset Bill
            </Button>
          )}
        </div>
      </div>

      {/* ── 2. Simple 3-Step Progress Guide ── */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl border border-primary/30 bg-primary/10 p-2 font-bold text-primary flex items-center justify-center gap-1.5">
          <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px]">1</span>
          <span>Scan / Select Bags</span>
        </div>
        <div className={`rounded-xl border p-2 font-bold flex items-center justify-center gap-1.5 ${customerPhone || cart.length > 0 ? 'border-primary/30 bg-primary/10 text-primary' : 'border-border bg-card text-muted-foreground'}`}>
          <span className="flex size-5 items-center justify-center rounded-full bg-secondary text-foreground text-[10px]">2</span>
          <span>Customer Mobile</span>
        </div>
        <div className={`rounded-xl border p-2 font-bold flex items-center justify-center gap-1.5 ${cart.length > 0 ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700' : 'border-border bg-card text-muted-foreground'}`}>
          <span className="flex size-5 items-center justify-center rounded-full bg-secondary text-foreground text-[10px]">3</span>
          <span>Collect Pay & Print</span>
        </div>
      </div>

      {/* ── 3. Main Split POS Layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* ── LEFT: Products Catalog & Easy Barcode Search (7 Cols) ── */}
        <div className="lg:col-span-7 space-y-3.5">
          {/* Big Barcode Search Box */}
          <div className="rounded-2xl border-2 border-primary/30 bg-card p-3.5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <Barcode className="size-4" /> 1. Scan Barcode Gun or Search Bag Name / SKU
              </span>
              <span className="text-[11px] font-semibold text-emerald-600">● Scanner Ready</span>
            </div>
            <BarcodeScanner onProductScanned={addToCart} />
          </div>

          {/* Quick Categories Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`
                  shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer shadow-2xs
                  ${categoryFilter === cat ? 'bg-primary text-primary-foreground scale-102' : 'bg-secondary text-foreground hover:bg-muted'}
                `}
              >
                {cat === 'ALL' ? 'All Bags' : cat}
              </button>
            ))}
          </div>

          {/* Bag Product Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[500px] overflow-y-auto pr-1">
            {filteredProducts.map((product) => {
              const stock = getStockForBranch(product, activeBranchId)
              const isOutOfStock = stock <= 0

              return (
                <div
                  key={product.id}
                  onClick={() => !isOutOfStock && addToCart(product)}
                  className={`
                    group relative flex flex-col justify-between rounded-2xl border-2 p-3 shadow-sm transition-all
                    ${isOutOfStock ? 'border-border bg-muted/40 opacity-50 cursor-not-allowed' : 'border-border bg-card hover:border-primary hover:shadow-md cursor-pointer active:scale-97'}
                  `}
                >
                  <div>
                    {/* Image & Stock Badge */}
                    <div className="relative mb-2 aspect-4/3 w-full overflow-hidden rounded-xl bg-secondary/30">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="size-full object-cover transition-transform group-hover:scale-105"
                      />
                      <span
                        className={`
                          absolute right-1.5 top-1.5 rounded-md px-2 py-0.5 text-[10px] font-bold shadow-xs
                          ${isOutOfStock ? 'bg-destructive text-white' : stock <= 5 ? 'bg-amber-500 text-white' : 'bg-emerald-600 text-white'}
                        `}
                      >
                        {isOutOfStock ? 'Out of Stock' : `${stock} in Shop`}
                      </span>
                    </div>

                    {/* Product Name & SKU */}
                    <span className="font-mono text-[10px] font-bold bg-secondary px-1.5 py-0.5 rounded text-foreground">
                      {product.sku}
                    </span>
                    <h4 className="font-bold text-foreground text-xs line-clamp-2 leading-tight mt-1">
                      {product.name}
                    </h4>
                  </div>

                  {/* Price & Add Button */}
                  <div className="flex items-center justify-between pt-2 mt-2 border-t border-border/80">
                    <div>
                      <span className="text-sm font-bold text-primary font-serif">₹{product.price}</span>
                      <span className="text-[10px] text-muted-foreground line-through ml-1 font-mono">₹{product.mrp}</span>
                    </div>
                    <Button
                      size="sm"
                      disabled={isOutOfStock}
                      className="h-8 px-2.5 rounded-lg bg-primary text-primary-foreground font-bold text-xs gap-1 shadow-xs"
                    >
                      <Plus className="size-3.5" /> Add
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── RIGHT: Simple Live Cart & Big Pay Button (5 Cols) ── */}
        <div className="lg:col-span-5 space-y-3.5">
          <div className="rounded-2xl border-2 border-border bg-card p-4 shadow-sm space-y-3.5 flex flex-col justify-between min-h-[580px]">
            <div className="space-y-3">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border pb-2">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="size-5 text-primary" />
                  <h3 className="font-serif font-bold text-foreground text-base">
                    Current Bill ({cart.reduce((s, i) => s + i.quantity, 0)} bags)
                  </h3>
                </div>
                <span className="text-xs font-bold text-primary">
                  {currentBranch.code} Counter
                </span>
              </div>

              {/* Customer Mobile (Big Input) */}
              <div className="rounded-xl border border-border bg-secondary/40 p-3 space-y-2">
                <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Phone className="size-3.5 text-primary" /> Customer Mobile Number
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Input
                    type="tel"
                    maxLength={10}
                    placeholder="e.g. 98250 99887"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, ''))}
                    className="h-10 text-sm font-bold bg-background text-foreground tracking-wider"
                  />
                  <Input
                    type="text"
                    placeholder="Customer Name (Optional)"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="h-10 text-xs bg-background text-foreground"
                  />
                </div>
              </div>

              {/* Cart Items List */}
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground space-y-2 border-2 border-dashed border-border rounded-xl">
                    <ShoppingBag className="size-10 text-muted-foreground/40 stroke-1" />
                    <p className="text-xs font-bold text-foreground">Cart is currently empty</p>
                    <p className="text-[11px] text-muted-foreground max-w-[220px]">
                      Click bags on left or scan hangtag barcode to add to bill.
                    </p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center justify-between gap-2 rounded-xl border-2 border-border/80 bg-background p-2.5 text-xs shadow-2xs"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[9px] font-bold bg-primary/10 text-primary px-1.5 py-0.5 rounded">
                            {item.product.sku}
                          </span>
                          <p className="font-bold text-foreground truncate max-w-[140px] text-xs">
                            {item.product.name}
                          </p>
                        </div>
                        <div className="text-[11px] text-muted-foreground mt-0.5">
                          Rate: <strong>₹{item.unitPrice}</strong>
                        </div>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex items-center gap-1 bg-secondary p-1 rounded-lg border border-border">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="flex size-7 items-center justify-center rounded-md bg-background text-foreground font-bold hover:bg-muted shadow-2xs cursor-pointer"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-6 text-center font-bold text-sm text-foreground">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold shadow-2xs cursor-pointer"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>

                      {/* Line Total & Remove */}
                      <div className="text-right min-w-[65px]">
                        <span className="font-bold text-foreground text-sm font-serif">₹{item.lineTotal}</span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id)}
                          className="block ml-auto text-[11px] text-destructive font-semibold hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* ── Bill Summary & Big Green Pay Button ── */}
            <div className="space-y-3 pt-3 border-t-2 border-border">
              <div className="space-y-1.5 text-xs rounded-xl bg-secondary/50 p-3 border border-border">
                <div className="flex justify-between text-muted-foreground">
                  <span>Total Items:</span>
                  <span className="font-bold text-foreground">{cart.reduce((s, i) => s + i.quantity, 0)} bags</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>GST (18% Included):</span>
                  <span>₹{totalTax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-baseline border-t border-border/80 pt-2 text-base font-bold text-foreground">
                  <span className="text-sm">Payable Amount:</span>
                  <span className="text-2xl font-serif font-bold text-primary">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Big Green Pay Button */}
              <Button
                onClick={handleOpenPayment}
                disabled={cart.length === 0}
                className="w-full h-14 text-base font-bold gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg rounded-xl cursor-pointer"
              >
                <CreditCard className="size-5" />
                Collect ₹{grandTotal.toLocaleString('en-IN')} & Print Invoice
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────
          PAYMENT MODAL (Cash / Google Pay Selection)
      ──────────────────────────────────────────────────────── */}
      <Dialog.Root open={paymentModalOpen} onOpenChange={setPaymentModalOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150" />

          <Dialog.Popup
            className="
              fixed left-1/2 top-1/2 z-50
              w-[calc(100%-2rem)] max-w-md
              -translate-x-1/2 -translate-y-1/2
              rounded-2xl border-2 border-border bg-card
              p-5 sm:p-6 shadow-2xl outline-none duration-150
              max-h-[92vh] overflow-y-auto
              data-[starting-style]:scale-95
              data-[starting-style]:opacity-0
            "
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <Dialog.Title className="text-xl font-bold font-serif text-foreground">
                  Select Payment Method
                </Dialog.Title>
                <Dialog.Description className="text-xs text-muted-foreground">
                  Total Bill Amount: <strong className="text-primary text-sm font-serif">₹{grandTotal.toLocaleString('en-IN')}</strong>
                </Dialog.Description>
              </div>
              <Dialog.Close className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted cursor-pointer">
                ✕
              </Dialog.Close>
            </div>

            <div className="space-y-4 pt-4 text-xs">
              {/* Big 3 Payment Buttons */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'Cash', label: 'Cash', icon: Wallet, color: 'border-emerald-600 bg-emerald-500/10 text-emerald-700' },
                  { id: 'UPI', label: 'Google Pay / UPI', icon: QrCode, color: 'border-blue-600 bg-blue-500/10 text-blue-700' },
                  { id: 'Card', label: 'Card Swipe', icon: CreditCard, color: 'border-purple-600 bg-purple-500/10 text-purple-700' },
                ].map((mode) => {
                  const active = paymentMode === mode.id
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setPaymentMode(mode.id as any)}
                      className={`
                        flex flex-col items-center justify-center gap-1.5 rounded-2xl border-2 p-3 text-xs font-bold transition-all cursor-pointer
                        ${active ? `${mode.color} shadow-sm scale-102` : 'border-border bg-secondary/40 text-muted-foreground hover:bg-muted'}
                      `}
                    >
                      <mode.icon className="size-6" />
                      <span className="text-center">{mode.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Cash Calculator Box */}
              {paymentMode === 'Cash' && (
                <div className="space-y-3 rounded-2xl border border-border bg-secondary/30 p-4">
                  <label className="text-xs font-bold text-foreground block">
                    Cash Tendered by Customer (₹):
                  </label>
                  <Input
                    type="number"
                    value={cashTendered}
                    onChange={(e) => setCashTendered(e.target.value)}
                    className="h-12 text-xl font-bold font-mono text-center bg-background"
                  />

                  {/* Quick Currency Chips */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] text-muted-foreground font-semibold">Quick select:</span>
                    <button
                      type="button"
                      onClick={() => handleQuickCash(grandTotal)}
                      className="rounded-lg bg-background border border-border px-2.5 py-1 text-xs font-bold text-foreground hover:bg-secondary cursor-pointer"
                    >
                      Exact ₹{grandTotal}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickCash(500)}
                      className="rounded-lg bg-background border border-border px-2 py-1 text-xs font-bold text-foreground hover:bg-secondary cursor-pointer"
                    >
                      ₹500
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickCash(1000)}
                      className="rounded-lg bg-background border border-border px-2 py-1 text-xs font-bold text-foreground hover:bg-secondary cursor-pointer"
                    >
                      ₹1000
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickCash(2000)}
                      className="rounded-lg bg-background border border-border px-2 py-1 text-xs font-bold text-foreground hover:bg-secondary cursor-pointer"
                    >
                      ₹2000
                    </button>
                  </div>

                  {parseFloat(cashTendered) > grandTotal && (
                    <div className="flex justify-between items-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 p-3 text-emerald-800 font-bold">
                      <span>Change Due to Customer:</span>
                      <span className="text-xl font-serif">₹{(parseFloat(cashTendered) - grandTotal).toFixed(2)}</span>
                    </div>
                  )}
                </div>
              )}

              {/* UPI QR Code Box */}
              {paymentMode === 'UPI' && (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-secondary/30 p-4 text-center space-y-3">
                  <div className="flex size-40 items-center justify-center rounded-2xl border-2 border-primary bg-white p-2 shadow-sm">
                    <div className="grid grid-cols-4 gap-1.5 size-full p-1.5 bg-neutral-900 rounded-lg">
                      {Array.from({ length: 16 }).map((_, i) => (
                        <div key={i} className={`rounded-xs ${i % 2 === 0 ? 'bg-white' : 'bg-primary'}`} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-sm">PhonePe / Google Pay QR Code</p>
                    <p className="text-base font-serif font-bold text-primary mt-0.5">₹{grandTotal.toLocaleString('en-IN')}</p>
                    <p className="text-[11px] text-muted-foreground mt-1">Ask customer to scan with any UPI app</p>
                  </div>
                </div>
              )}

              {/* Confirm Finish Button */}
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
                <Button variant="outline" size="sm" onClick={() => setPaymentModalOpen(false)}>
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleCompleteOrder}
                  className="h-11 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1.5 shadow-md cursor-pointer"
                >
                  <CheckCircle2 className="size-4" />
                  Finish & Print Bill
                </Button>
              </div>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Invoice Modal */}
      {invoiceModalOpen && (
        <PosInvoiceModal
          open={invoiceModalOpen}
          onClose={() => setInvoiceModalOpen(false)}
          order={completedOrder}
        />
      )}
    </div>
  )
}
