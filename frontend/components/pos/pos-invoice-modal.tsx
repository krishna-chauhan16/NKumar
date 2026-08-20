'use client'

import { useState } from 'react'
import { Dialog } from '@base-ui/react'
import { Button } from '@/components/ui/button'
import { PosOrder, getBranchDetails } from '@/lib/pos-store'
import {
  CheckCircle2,
  Download,
  FileText,
  MessageSquare,
  Printer,
  Receipt,
  Share2,
  Store,
  X,
} from 'lucide-react'
import { toast } from 'sonner'

export function PosInvoiceModal({
  open,
  onClose,
  order,
}: {
  open: boolean
  onClose: () => void
  order: PosOrder | null
}) {
  const [printFormat, setPrintFormat] = useState<'A4' | 'THERMAL'>('A4')

  if (!order) return null

  const branch = getBranchDetails(order.branchId)

  const handlePrint = () => {
    window.print()
  }

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello ${order.customer.name || 'Customer'}! Thank you for purchasing from N. Kumar - The Bag Shop (${branch.name}).\n\n📄 Invoice No: ${order.invoiceNumber}\n💰 Total Amount: ₹${order.grandTotal.toLocaleString('en-IN')}\nPayment: ${order.paymentMode}\n\nHave a wonderful day!`
    )
    const phone = order.customer.phone.replace(/\D/g, '')
    const url = phone ? `https://wa.me/91${phone}?text=${text}` : `https://wa.me/?text=${text}`
    window.open(url, '_blank')
  }

  return (
    <Dialog.Root open={open} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150" />

        <Dialog.Popup
          className="
            fixed left-1/2 top-1/2 z-50
            w-[calc(100%-2rem)] max-w-3xl
            -translate-x-1/2 -translate-y-1/2
            rounded-2xl border border-border bg-card
            p-5 sm:p-6 shadow-2xl outline-none duration-150
            max-h-[94vh] overflow-y-auto
            data-[starting-style]:scale-95
            data-[starting-style]:opacity-0
          "
        >
          {/* Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 font-bold">
                <CheckCircle2 className="size-5" />
              </span>
              <div>
                <Dialog.Title className="text-lg font-bold font-serif tracking-tight text-foreground flex items-center gap-2">
                  Invoice Generated: {order.invoiceNumber}
                </Dialog.Title>
                <Dialog.Description className="text-xs text-muted-foreground">
                  Order placed on {new Date(order.createdAt).toLocaleString('en-IN')}
                </Dialog.Description>
              </div>
            </div>

            {/* Format Toggle (A4 vs 80mm Thermal) */}
            <div className="flex items-center gap-1.5 rounded-lg border border-border bg-secondary/50 p-1">
              <button
                type="button"
                onClick={() => setPrintFormat('A4')}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition-colors cursor-pointer ${
                  printFormat === 'A4' ? 'bg-background shadow-2xs text-primary font-semibold' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <FileText className="size-3.5" /> A4 Tax Invoice
              </button>
              <button
                type="button"
                onClick={() => setPrintFormat('THERMAL')}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition-colors cursor-pointer ${
                  printFormat === 'THERMAL' ? 'bg-background shadow-2xs text-primary font-semibold' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Receipt className="size-3.5" /> 80mm Thermal
              </button>
            </div>
          </div>

          {/* ────────────────────────────────────────────────────────
              INVOICE PREVIEW CONTAINER
          ──────────────────────────────────────────────────────── */}
          <div className="py-4">
            {printFormat === 'A4' ? (
              /* ========================================================
                 1. A4 STANDARD TAX INVOICE
              ======================================================== */
              <div
                id="printable-a4-invoice"
                className="rounded-xl border border-neutral-300 bg-white p-6 text-neutral-900 shadow-sm text-xs font-sans"
              >
                {/* Header Letterhead */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b-2 border-neutral-900 pb-4 gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="flex size-8 items-center justify-center rounded-lg bg-neutral-900 text-white font-serif font-bold text-sm">
                        NK
                      </span>
                      <h2 className="text-xl font-bold font-serif tracking-tight text-neutral-950 uppercase">
                        N. KUMAR · THE BAG SHOP
                      </h2>
                    </div>
                    <p className="text-[11px] font-semibold text-neutral-700 mt-1">{branch.name}</p>
                    <p className="text-[10px] text-neutral-600 max-w-sm">{branch.address}, {branch.city} - {branch.pincode}</p>
                    <p className="text-[10px] text-neutral-600">Ph: {branch.phone} | GSTIN: {branch.gstin}</p>
                  </div>
                  <div className="text-left sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 w-full sm:w-auto">
                    <span className="rounded bg-neutral-900 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
                      Tax / Retail Invoice
                    </span>
                    <p className="text-sm font-bold text-neutral-950 mt-1">{order.invoiceNumber}</p>
                    <p className="text-[10px] text-neutral-600">Date: {new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                    <p className="text-[10px] text-neutral-600">Cashier: {order.cashierName}</p>
                  </div>
                </div>

                {/* Bill To Info */}
                <div className="grid grid-cols-2 gap-4 py-3 border-b border-neutral-200">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-neutral-500">Billed To (Customer)</span>
                    <p className="font-bold text-neutral-950 text-xs mt-0.5">{order.customer.name || 'Walk-in Retail Buyer'}</p>
                    <p className="text-[11px] text-neutral-700">Phone: {order.customer.phone || 'N/A'}</p>
                    {order.customer.gstin && <p className="text-[10px] text-neutral-600">Buyer GSTIN: {order.customer.gstin}</p>}
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-neutral-500">Payment Summary</span>
                    <p className="font-bold text-neutral-950 text-xs mt-0.5">Mode: {order.paymentMode}</p>
                    <p className="text-[11px] text-emerald-700 font-semibold">Status: Paid in Full</p>
                  </div>
                </div>

                {/* Items Table */}
                <div className="overflow-x-auto my-3">
                  <table className="w-full text-left border-collapse text-[11px] min-w-[480px]">
                    <thead>
                      <tr className="border-b border-neutral-300 bg-neutral-100 text-neutral-700 font-semibold">
                        <th className="py-2 px-2">#</th>
                        <th className="py-2 px-2">Item / Bag Description</th>
                        <th className="py-2 px-2">HSN</th>
                        <th className="py-2 px-2 text-center">Qty</th>
                        <th className="py-2 px-2 text-right">MRP</th>
                        <th className="py-2 px-2 text-right">Rate</th>
                        <th className="py-2 px-2 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200">
                      {order.items.map((item, i) => (
                        <tr key={i} className="text-neutral-800">
                          <td className="py-2 px-2 font-mono text-[10px]">{i + 1}</td>
                          <td className="py-2 px-2">
                            <span className="font-semibold text-neutral-950">{item.product.name}</span>
                            <span className="block text-[9px] text-neutral-500">SKU: {item.product.sku} | Color: {item.product.color}</span>
                          </td>
                          <td className="py-2 px-2 font-mono text-[10px]">{item.product.hsnCode}</td>
                          <td className="py-2 px-2 text-center font-bold">{item.quantity}</td>
                          <td className="py-2 px-2 text-right text-neutral-500 line-through text-[10px]">₹{item.product.mrp}</td>
                          <td className="py-2 px-2 text-right">₹{item.unitPrice}</td>
                          <td className="py-2 px-2 text-right font-bold text-neutral-950">₹{item.lineTotal}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Totals Calculation */}
                <div className="flex justify-end pt-2 border-t border-neutral-300">
                  <div className="w-64 space-y-1 text-right text-[11px]">
                    <div className="flex justify-between text-neutral-600">
                      <span>Subtotal:</span>
                      <span>₹{order.subtotal.toFixed(2)}</span>
                    </div>
                    {order.totalDiscount > 0 && (
                      <div className="flex justify-between text-emerald-700">
                        <span>Discount Applied:</span>
                        <span>-₹{order.totalDiscount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-neutral-600">
                      <span>CGST (9%):</span>
                      <span>₹{order.cgst.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-neutral-600">
                      <span>SGST (9%):</span>
                      <span>₹{order.sgst.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t border-neutral-900 pt-1 text-sm font-bold text-neutral-950">
                      <span>Grand Total:</span>
                      <span>₹{order.grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                {/* Terms & Authorized Signatory */}
                <div className="flex items-end justify-between pt-6 border-t border-neutral-200 mt-4 text-[9px] text-neutral-600">
                  <div className="max-w-xs space-y-0.5">
                    <p className="font-bold text-neutral-800">Terms & Conditions:</p>
                    <p>1. Goods once sold can be exchanged within 7 days with invoice.</p>
                    <p>2. 1-Year stitching and zipper warranty on manufacturing bags.</p>
                  </div>
                  <div className="text-center">
                    <div className="h-8"></div>
                    <p className="font-bold text-neutral-900 border-t border-neutral-400 pt-1">Authorized Signatory</p>
                    <p className="text-[8px] text-neutral-500">N. Kumar - The Bag Shop</p>
                  </div>
                </div>
              </div>
            ) : (
              /* ========================================================
                 2. 80MM COMPACT POS THERMAL RECEIPT
              ======================================================== */
              <div
                id="printable-thermal-receipt"
                className="mx-auto max-w-[320px] rounded-lg border border-neutral-300 bg-white p-4 font-mono text-[11px] text-neutral-950 shadow-sm"
              >
                <div className="text-center border-b border-dashed border-neutral-400 pb-2">
                  <p className="text-base font-bold uppercase tracking-wider">N. KUMAR</p>
                  <p className="text-[10px] font-bold text-neutral-700">THE BAG SHOP · NADIAD</p>
                  <p className="text-[9px] text-neutral-600">{branch.name}</p>
                  <p className="text-[8px] text-neutral-500">{branch.address}</p>
                  <p className="text-[9px] text-neutral-600">Ph: {branch.phone}</p>
                  <p className="text-[9px] text-neutral-600">GSTIN: {branch.gstin}</p>
                </div>

                <div className="py-2 border-b border-dashed border-neutral-400 text-[10px] space-y-0.5">
                  <div className="flex justify-between">
                    <span>Inv: {order.invoiceNumber}</span>
                    <span>{new Date(order.createdAt).toLocaleDateString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cust: {order.customer.name || 'Retail'}</span>
                    <span>Ph: {order.customer.phone || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cashier: {order.cashierName}</span>
                    <span>{new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>

                {/* Items */}
                <div className="py-2 border-b border-dashed border-neutral-400 space-y-1.5">
                  {order.items.map((item, i) => (
                    <div key={i} className="text-[10px]">
                      <div className="flex justify-between font-bold">
                        <span className="truncate max-w-[180px]">{item.product.name}</span>
                        <span>₹{item.lineTotal}</span>
                      </div>
                      <div className="flex justify-between text-[9px] text-neutral-600">
                        <span>{item.quantity} x ₹{item.unitPrice} ({item.product.sku})</span>
                        {item.discountAmount > 0 && <span className="text-emerald-700">Disc: -₹{item.discountAmount}</span>}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="py-2 border-b border-dashed border-neutral-400 space-y-1 text-[11px]">
                  <div className="flex justify-between">
                    <span>Items ({order.items.reduce((s, x) => s + x.quantity, 0)}):</span>
                    <span>₹{order.subtotal.toFixed(2)}</span>
                  </div>
                  {order.totalDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Discount:</span>
                      <span>-₹{order.totalDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[10px] text-neutral-600">
                    <span>GST (Incl. 18%):</span>
                    <span>₹{(order.cgst + order.sgst).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold border-t border-neutral-800 pt-1">
                    <span>TOTAL:</span>
                    <span>₹{order.grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[10px]">
                    <span>Paid Via:</span>
                    <span className="font-bold">{order.paymentMode}</span>
                  </div>
                </div>

                <div className="text-center pt-3 text-[9px] space-y-1 text-neutral-600">
                  <p className="font-bold text-neutral-800">THANK YOU FOR VISITING!</p>
                  <p>Exchange within 7 days with bill.</p>
                  <p className="text-[8px] text-neutral-400">www.nkumarbags.com</p>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border">
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleWhatsApp}
                className="gap-1.5 border-emerald-600/30 text-emerald-600 hover:bg-emerald-500/10 cursor-pointer"
              >
                <Share2 className="size-3.5" />
                Share WhatsApp Bill
              </Button>
              <Button size="sm" onClick={handlePrint} className="gap-1.5 bg-primary text-primary-foreground font-semibold">
                <Printer className="size-4" />
                Print {printFormat === 'A4' ? 'A4 Invoice' : 'Thermal Receipt'}
              </Button>
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
