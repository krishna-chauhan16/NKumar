'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { products, type Product } from '@/lib/products'
import { ProductCard } from './product-card'

const tabs = [
  { key: 'best', label: 'Best Sellers' },
  { key: 'new', label: 'New Arrivals' },
] as const

export function BestsellersCarousel() {
  const [active, setActive] = useState<(typeof tabs)[number]['key']>('best')
  const scrollerRef = useRef<HTMLDivElement>(null)

  const list: Product[] =
    active === 'best'
      ? products.filter((p) => p.bestSeller)
      : products.filter((p) => p.newArrival)

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: 'smooth' })
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold tracking-widest text-accent uppercase">
            Trending Now
          </span>
          <div className="mt-3 flex gap-2">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setActive(t.key)}
                className={cn(
                  'rounded-full px-4 py-2 font-serif text-lg font-bold transition-colors sm:text-2xl',
                  active === t.key
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Scroll left"
            onClick={() => scrollBy(-1)}
          >
            <ChevronLeft className="size-5" />
          </Button>
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Scroll right"
            onClick={() => scrollBy(1)}
          >
            <ChevronRight className="size-5" />
          </Button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {list.map((product) => (
          <div
            key={product.id}
            className="w-[70%] shrink-0 snap-start sm:w-[45%] lg:w-[23%]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  )
}
