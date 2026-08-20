'use client'

import Link from 'next/link'
import { PosTerminal } from '@/components/pos/pos-terminal'
import { ArrowLeft, Building2, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function PosTerminalPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* ── POS Header ── */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur px-4 py-2.5 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="size-3.5" />
              <span>Back to Dashboard</span>
            </Link>
            <span className="text-border">|</span>
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-lg bg-primary font-serif text-xs font-bold text-primary-foreground">
                NK
              </span>
              <span className="font-serif font-bold text-sm text-foreground">
                N. Kumar POS Terminal (Nadiad)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              <Store className="size-3.5" /> Live Store
            </Link>
          </div>
        </div>
      </header>

      {/* ── Main POS Terminal Body ── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-4 sm:px-6">
        <PosTerminal />
      </main>
    </div>
  )
}
