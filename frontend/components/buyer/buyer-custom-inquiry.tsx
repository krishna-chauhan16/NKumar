'use client'

import { useState } from 'react'
import {
  Factory,
  Sparkles,
  Wrench,
  Send,
  CheckCircle2,
  Clock,
  MessageCircle,
  FileText,
  Phone,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  CustomBagInquiry,
  getCustomInquiries,
  addCustomInquiry,
} from '@/lib/auth-store'
import { toast } from 'sonner'

export function BuyerCustomInquiry() {
  const [inquiries, setInquiries] = useState<CustomBagInquiry[]>(getCustomInquiries())
  const [bagType, setBagType] = useState('Heavy Duty 3-Compartment School Backpacks')
  const [quantity, setQuantity] = useState(50)
  const [material, setMaterial] = useState('Water-Resistant 900D Ballistic Polyester')
  const [customLogo, setCustomLogo] = useState(true)
  const [purpose, setPurpose] = useState<CustomBagInquiry['purpose']>('School Bulk Order')
  const [notes, setNotes] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const newInquiry: CustomBagInquiry = {
      id: `inq-${Date.now()}`,
      inquiryNumber: `NKR-INQ-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      bagType,
      quantity,
      material,
      customLogo,
      purpose,
      notes,
      status: 'Received',
      submittedAt: 'Just now',
    }

    const updated = addCustomInquiry(newInquiry)
    setInquiries(updated)

    setTimeout(() => {
      setIsSubmitting(false)
      toast.success(
        `Inquiry ${newInquiry.inquiryNumber} submitted to N. Kumar Nadiad Workshop! Our team will send a quotation within 24 hours.`
      )
      setNotes('')
    }, 400)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-bold text-gold-foreground flex items-center gap-1">
            <Factory className="size-3" /> Nadiad Workshop Direct
          </span>
        </div>
        <h2 className="font-serif text-2xl font-bold text-foreground mt-1.5">
          Custom Bag Manufacturing & Bulk Orders
        </h2>
        <p className="text-xs text-muted-foreground">
          Need custom school bags, corporate branded laptop sleeves, or customized leather luggage? Get direct factory pricing from our Nadiad facility.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Inquiry Submission Form (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-border text-xs font-semibold text-primary">
            <Wrench className="size-4" />
            <span>Create New Manufacturing Request</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Order Purpose *</label>
                <select
                  className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value as any)}
                >
                  <option value="School Bulk Order">🎒 School Bulk Order (Bags & Pouches)</option>
                  <option value="Corporate Gift">💼 Corporate Gift (Laptop Backpacks)</option>
                  <option value="Custom Leather">🧳 Custom Leather Briefcase / Luggage</option>
                  <option value="Personalized Luggage">✈️ Personalized Travel Trolleys</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Estimated Quantity (Units) *</label>
                <Input
                  type="number"
                  min="10"
                  max="10000"
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="h-9 text-xs font-bold"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-foreground">Bag Design / Specification *</label>
              <Input
                required
                placeholder="e.g. 3-Compartment School Backpack with bottle holder & rain cover"
                value={bagType}
                onChange={(e) => setBagType(e.target.value)}
                className="h-9 text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-foreground">Preferred Fabric / Material</label>
              <select
                className="w-full h-9 rounded-lg border border-border bg-background px-3 text-xs"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
              >
                <option value="Water-Resistant 900D Ballistic Polyester">Water-Resistant 900D Ballistic Polyester (Durable School)</option>
                <option value="Full-Grain Genuine Hunter Leather">Full-Grain Genuine Hunter Leather (Executive / Premium)</option>
                <option value="Polycarbonate Hard-Shell">Polycarbonate Hard-Shell (Trolleys & Suitcases)</option>
                <option value="Heavy-Duty Waxed Canvas">Heavy-Duty Waxed Canvas (Vintage Duffles)</option>
                <option value="Ripstop Oxford Nylon">Ripstop Oxford Nylon (Lightweight Gym & Travel)</option>
              </select>
            </div>

            <label className="flex items-center gap-2 p-2.5 rounded-xl border border-border bg-secondary/20 cursor-pointer">
              <input
                type="checkbox"
                checked={customLogo}
                onChange={(e) => setCustomLogo(e.target.checked)}
                className="size-4 rounded text-primary"
              />
              <div>
                <span className="font-semibold text-foreground">Custom Logo Embroidery / Metal Badge</span>
                <span className="text-[11px] text-muted-foreground block">
                  Add custom school emblem, company logo, or personalized initials on the bags.
                </span>
              </div>
            </label>

            <div className="space-y-1.5">
              <label className="font-semibold text-foreground">Special Instructions / Color Preferences</label>
              <textarea
                rows={3}
                placeholder="Specify dimensions, zip types, padding requirements, delivery timeline in Nadiad/Gujarat..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-lg border border-border bg-background p-2.5 text-xs text-foreground"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-muted-foreground">
                📍 Samples manufactured at Nadiad Workshop
              </span>
              <Button
                type="submit"
                size="sm"
                disabled={isSubmitting}
                className="h-9 px-4 bg-primary text-primary-foreground font-semibold gap-1.5"
              >
                <Send className="size-3.5" />
                {isSubmitting ? 'Sending Request...' : 'Submit Inquiry'}
              </Button>
            </div>
          </form>
        </div>

        {/* Right: Previous Inquiries & Workshop Contact (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5 space-y-3 shadow-xs">
            <h3 className="font-serif font-bold text-sm text-foreground">
              Your Active Workshop Inquiries
            </h3>

            <div className="space-y-3">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-xl border border-border bg-secondary/20 p-3.5 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-primary text-[11px]">
                      {inq.inquiryNumber}
                    </span>
                    <span className="rounded-full bg-gold/15 text-gold-foreground border border-gold/30 px-2 py-0.5 text-[10px] font-bold">
                      {inq.status}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground text-xs">{inq.bagType}</h4>
                    <p className="text-[11px] text-muted-foreground">
                      Qty: {inq.quantity} units • {inq.purpose}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-border flex items-center justify-between text-[10px] text-muted-foreground">
                    <span>Submitted: {inq.submittedAt}</span>
                    <a
                      href={`https://wa.me/919998233335?text=Hello%20N.Kumar%20Workshop,%20discussing%20Inquiry%20${inq.inquiryNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 font-bold hover:underline flex items-center gap-0.5"
                    >
                      <MessageCircle className="size-3" /> WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Workshop Help Card */}
          <div className="rounded-2xl border border-gold/40 bg-gold/10 p-4 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-gold-foreground font-bold font-serif">
              <Factory className="size-4 text-gold" />
              <span>N. Kumar Workshop Desk</span>
            </div>
            <p className="text-muted-foreground text-[11px] leading-relaxed">
              Have bulk requirements or urgent custom sample requests? Call our Nadiad production manager directly:
            </p>
            <div className="pt-1 flex items-center gap-3">
              <a
                href="tel:+919998233335"
                className="font-bold text-foreground hover:text-primary transition-colors flex items-center gap-1"
              >
                <Phone className="size-3 text-gold" /> +91 99982 33335
              </a>
              <span className="text-muted-foreground">·</span>
              <span className="text-[11px] text-muted-foreground">10:00 AM – 8:00 PM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
