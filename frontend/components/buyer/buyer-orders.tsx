'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Factory,
  FileText,
  MapPin,
  MessageCircle,
  Package,
  RefreshCw,
  Search,
  ShieldCheck,
  Store,
  Truck,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BuyerOrder, getBuyerOrders } from '@/lib/auth-store'
import { toast } from 'sonner'
import { useCart } from '@/components/store/cart-context'
import { products } from '@/lib/products'

export function BuyerOrders() {
  const [orders, setOrders] = useState<BuyerOrder[]>(getBuyerOrders())
  const [selectedOrder, setSelectedOrder] = useState<BuyerOrder | null>(orders[0] || null)
  const [search, setSearch] = useState('')
  const { addItem } = useCart()

  const filtered = orders.filter(
    (o) =>
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.items.some((i) => i.name.toLowerCase().includes(search.toLowerCase()) || i.brand.toLowerCase().includes(search.toLowerCase()))
  )

  const handleDownloadInvoice = (order: BuyerOrder) => {
    toast.success(`Invoice "${order.invoiceNumber}.pdf" downloaded for Order ${order.orderNumber}!`)
  }

  const handleReorder = (item: BuyerOrder['items'][0]) => {
    const matched = products.find((p) => p.name === item.name) || {
      id: item.sku,
      slug: 'reorder-item',
      name: item.name,
      brand: item.brand as any,
      category: 'Travel Bags & Trolleys' as any,
      price: item.price,
      mrp: item.price * 1.5,
      rating: 4.8,
      reviews: 50,
      image: item.image,
      colors: [item.color],
      description: 'Re-ordered item from N. Kumar',
    }
    addItem(matched, item.color)
    toast.success(`Added "${item.name}" back to your shopping cart!`)
  }

  return (
    <div className="space-y-6">
      {/* Top Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            My Orders & Live Tracking
          </h2>
          <p className="text-xs text-muted-foreground">
            Track real-time workshop dispatch, delivery status, and invoices.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by order ID, bag name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 pl-9 text-xs"
          />
        </div>
      </div>

      {/* Main Order Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Orders List (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {filtered.map((order) => {
            const isSelected = selectedOrder?.id === order.id
            return (
              <div
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                className={`rounded-2xl border transition-all cursor-pointer p-4 sm:p-5 space-y-3.5 ${
                  isSelected
                    ? 'border-primary bg-primary/5 ring-1 ring-primary/40 shadow-sm'
                    : 'border-border bg-card hover:border-primary/30 hover:bg-secondary/20'
                }`}
              >
                {/* Top status bar */}
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
                  <div>
                    <span className="font-mono font-bold text-xs text-foreground block">
                      {order.orderNumber}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      Placed on {order.date}
                    </span>
                  </div>

                  <div className="text-right">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        order.status === 'Delivered'
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                          : order.status === 'Shipped'
                          ? 'bg-primary/15 text-primary border border-primary/30'
                          : 'bg-gold/15 text-gold-foreground border border-gold/30'
                      }`}
                    >
                      {order.status === 'Delivered' ? (
                        <CheckCircle2 className="size-3" />
                      ) : (
                        <Truck className="size-3" />
                      )}
                      {order.status}
                    </span>
                    <span className="text-[10px] text-muted-foreground block mt-0.5">
                      Est. Delivery: {order.estimatedDelivery}
                    </span>
                  </div>
                </div>

                {/* Ordered Items List */}
                <div className="space-y-2.5">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="relative size-12 rounded-lg bg-secondary/40 border border-border shrink-0 overflow-hidden">
                        <Image
                          src={item.image || '/products/trolley-red.png'}
                          alt={item.name}
                          fill
                          className="object-cover p-1"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-xs text-foreground truncate">
                          {item.name}
                        </h4>
                        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                          <span>Qty: {item.quantity}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            {item.isManufacturedInHouse ? (
                              <span className="text-gold font-bold flex items-center gap-0.5">
                                <Factory className="size-2.5" /> N. Kumar In-House
                              </span>
                            ) : (
                              <span>Brand: {item.brand}</span>
                            )}
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="font-bold text-xs text-foreground">
                          ₹{item.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-border text-xs">
                  <span className="font-bold text-foreground">
                    Total: ₹{order.totalAmount.toLocaleString('en-IN')}
                  </span>

                  <div className="flex items-center gap-2">
                    <Button
                      size="xs"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDownloadInvoice(order)
                      }}
                      className="h-7 text-[11px] gap-1 text-muted-foreground hover:text-foreground"
                    >
                      <Download className="size-3" />
                      Invoice
                    </Button>
                    <Button
                      size="xs"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedOrder(order)
                      }}
                      className="h-7 text-[11px] gap-1 bg-primary text-primary-foreground"
                    >
                      Track Order
                      <ArrowRight className="size-3" />
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
              <Package className="size-10 mx-auto opacity-40 mb-2" />
              <p className="text-sm font-semibold">No orders found matching "{search}"</p>
              <Link href="/" className="mt-3 inline-block text-xs text-primary font-bold hover:underline">
                Explore Bag Showroom
              </Link>
            </div>
          )}
        </div>

        {/* Right: Live Tracking Card & Details (5 cols) */}
        <div className="lg:col-span-5">
          {selectedOrder ? (
            <div className="sticky top-20 rounded-2xl border border-border bg-card p-5 shadow-sm space-y-5">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <div>
                  <h3 className="font-serif font-bold text-base text-foreground flex items-center gap-2">
                    Live Tracking Details
                  </h3>
                  <span className="text-[11px] font-mono text-muted-foreground">
                    {selectedOrder.orderNumber}
                  </span>
                </div>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                  {selectedOrder.trackingNumber || 'Active Order'}
                </span>
              </div>

              {/* Interactive Status Stepper */}
              <div className="space-y-4">
                {[
                  {
                    step: 1,
                    title: 'Order Confirmed',
                    desc: `Payment verified (${selectedOrder.paymentMethod})`,
                    done: true,
                    time: `${selectedOrder.date}, 10:30 AM`,
                  },
                  {
                    step: 2,
                    title: 'Workshop Quality Check & Packing',
                    desc: 'Inspected at N. Kumar Nadiad Facility',
                    done: true,
                    time: `${selectedOrder.date}, 02:45 PM`,
                  },
                  {
                    step: 3,
                    title: 'Dispatched / In Transit',
                    desc: `Handed over to carrier (${selectedOrder.trackingNumber})`,
                    done: selectedOrder.status === 'Shipped' || selectedOrder.status === 'Delivered',
                    active: selectedOrder.status === 'Shipped',
                    time: selectedOrder.status === 'Shipped' ? 'In Transit to Nadiad Hub' : 'Completed',
                  },
                  {
                    step: 4,
                    title: 'Delivered',
                    desc: selectedOrder.deliveryAddress,
                    done: selectedOrder.status === 'Delivered',
                    active: selectedOrder.status === 'Delivered',
                    time: selectedOrder.status === 'Delivered' ? 'Delivered with Signature' : `Expected by ${selectedOrder.estimatedDelivery}`,
                  },
                ].map((s, idx) => (
                  <div key={idx} className="flex gap-3 relative group">
                    {/* Connecting line */}
                    {idx < 3 && (
                      <div
                        className={`absolute left-3.5 top-6 w-0.5 h-10 ${
                          s.done ? 'bg-primary' : 'bg-border'
                        }`}
                      />
                    )}

                    <div
                      className={`flex size-7 items-center justify-center rounded-full text-xs font-bold shrink-0 z-10 ${
                        s.done
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary text-muted-foreground border border-border'
                      }`}
                    >
                      {s.done ? <CheckCircle2 className="size-4" /> : s.step}
                    </div>

                    <div className="flex-1 pb-1">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-semibold ${s.done ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {s.title}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{s.time}</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-snug mt-0.5">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Address Box */}
              <div className="rounded-xl border border-border bg-secondary/30 p-3.5 space-y-1.5 text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-primary">
                  <MapPin className="size-3.5" />
                  <span>Delivery Address</span>
                </div>
                <p className="text-muted-foreground text-[11px] leading-relaxed">
                  {selectedOrder.deliveryAddress}
                </p>
              </div>

              {/* Support & Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border">
                <a
                  href={`https://wa.me/919998233335?text=Hello%20N.Kumar%20Support,%20I%20have%20a%20question%20about%20order%20${selectedOrder.orderNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600/90 text-white py-2 text-xs font-semibold hover:bg-emerald-500 transition-colors"
                >
                  <MessageCircle className="size-3.5" />
                  WhatsApp Help
                </a>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDownloadInvoice(selectedOrder)}
                  className="h-8.5 text-xs font-semibold gap-1"
                >
                  <FileText className="size-3.5 text-primary" />
                  Invoice PDF
                </Button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">
              <Package className="size-8 mx-auto opacity-50 mb-2" />
              <p className="text-xs font-medium">Select an order on the left to see live tracking details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
