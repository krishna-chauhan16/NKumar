'use client'

import { useState, useEffect } from 'react'
import { User, Mail, Phone, MapPin, Crown, Shield, Coins, Save, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AuthUser, DEMO_BUYER, getActiveUser, setActiveUser } from '@/lib/auth-store'
import { toast } from 'sonner'

export function BuyerProfile() {
  const [user, setUser] = useState<AuthUser>(getActiveUser() || DEMO_BUYER)
  const [firstname, setFirstname] = useState(user.firstname || 'Jignesh')
  const [lastname, setLastname] = useState(user.lastname || 'Patel')
  const [email, setEmail] = useState(user.email || 'jignesh.patel@gmail.com')
  const [mobile, setMobile] = useState(user.mobile || '+91 98250 99887')
  const [city, setCity] = useState(user.city || 'Nadiad')

  useEffect(() => {
    const u = getActiveUser() || DEMO_BUYER
    setUser(u)
    setFirstname(u.firstname || 'Jignesh')
    setLastname(u.lastname || 'Patel')
    setEmail(u.email || 'jignesh.patel@gmail.com')
    setMobile(u.mobile || '+91 98250 99887')
    setCity(u.city || 'Nadiad')
  }, [])

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    const updated: AuthUser = {
      ...user,
      firstname,
      lastname,
      name: `${firstname} ${lastname}`.trim(),
      email,
      mobile,
      city,
    }
    setActiveUser(updated)
    setUser(updated)
    toast.success('Your profile details have been updated!')
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">
          My Profile & Loyalty Rewards
        </h2>
        <p className="text-xs text-muted-foreground">
          Manage your personal details, loyalty tier benefits, and account preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Profile Edit Form (8 cols) */}
        <div className="lg:col-span-8 rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex items-center gap-3 pb-3 border-b border-border">
            <div className="flex size-12 items-center justify-center rounded-full bg-primary font-serif text-lg font-bold text-primary-foreground">
              {firstname.charAt(0)}
              {lastname.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-foreground text-sm">{user.name || `${firstname} ${lastname}`}</h3>
              <p className="text-xs text-muted-foreground">{email} • {city}, Gujarat</p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">First Name *</label>
                <Input
                  required
                  value={firstname}
                  onChange={(e) => setFirstname(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Last Name *</label>
                <Input
                  required
                  value={lastname}
                  onChange={(e) => setLastname(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Email Address *</label>
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Phone / Mobile *</label>
                <Input
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">City / Town</label>
                <Input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">State</label>
                <Input
                  value="Gujarat"
                  disabled
                  className="h-9 text-xs bg-secondary/50"
                />
              </div>
            </div>

            <div className="flex items-center justify-end pt-3 border-t border-border">
              <Button
                type="submit"
                size="sm"
                className="bg-primary text-primary-foreground font-semibold gap-1.5"
              >
                <Save className="size-3.5" />
                Save Changes
              </Button>
            </div>
          </form>
        </div>

        {/* Right: Loyalty Tier & Benefits Card (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl border border-gold/40 bg-linear-to-br from-gold/15 to-gold/5 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-bold font-serif text-gold-foreground">
                <Crown className="size-4 text-gold" />
                {user.membershipTier || 'Gold'} Member
              </span>
              <span className="rounded-full bg-gold/30 px-2 py-0.5 text-[10px] font-bold text-gold-foreground">
                VIP Club
              </span>
            </div>

            <div className="py-2 border-y border-gold/20 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-muted-foreground block uppercase tracking-wider">
                  Available Rewards
                </span>
                <span className="text-xl font-bold font-mono text-foreground flex items-center gap-1">
                  <Coins className="size-4 text-gold" />
                  {user.rewardPoints || 340} Coins
                </span>
              </div>
              <span className="text-xs text-muted-foreground">
                Worth ₹{user.rewardPoints || 340} on next bag
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5 font-medium text-foreground">
                <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                <span>Free Doorstep Delivery in Nadiad & Anand</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium text-foreground">
                <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                <span>5-Year Extended Workshop Warranty on In-House Bags</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium text-foreground">
                <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                <span>Priority Service at Nadiad Nexus-1 Showroom</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
