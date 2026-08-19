'use client'

import Link from 'next/link'
import { CheckCircle, ExternalLink, Heart, Shield, Sparkles } from 'lucide-react'

export function DashboardFooter() {
  return (
    <footer className="shrink-0 z-30 w-full border-t border-border bg-card/95 backdrop-blur supports-backdrop-filter:bg-card/85 shadow-[0_-2px_10px_rgba(0,0,0,0.03)]">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground">
          {/* Left: Brand copyright & info */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-serif font-bold text-foreground">
              N Kumar
            </span>
            <span>—</span>
            <span>The Bag Shop Operations Portal</span>
            <span className="hidden md:inline text-border">|</span>
            <span className="hidden md:inline">
              © {new Date().getFullYear()} All rights reserved.
            </span>
          </div>

          {/* Center: "Powered by N Kumar" Badge */}
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] font-semibold text-gold-foreground">
              <Sparkles className="size-3 text-gold" />
              <span>Powered by N Kumar</span>
            </div>
          </div>

          {/* Right: Status & Quick links */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              <span>System Operational</span>
            </div>
            <span className="text-border">|</span>
            <Link
              href="/"
              className="flex items-center gap-1 hover:text-foreground transition-colors"
            >
              Storefront <ExternalLink className="size-3" />
            </Link>
            <Link
              href="/category/Backpacks"
              className="hover:text-foreground transition-colors"
            >
              Catalog
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
