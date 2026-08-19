'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

type Slide = {
  image: string
  align: 'left' | 'right'
  eyebrow: string
  title: string
  subtitle: string
  cta: string
  href: string
}

const slides: Slide[] = [
  {
    image: '/hero/hero-travel.png',
    align: 'left',
    eyebrow: 'Travel Collection',
    title: 'Style That Travels With You',
    subtitle:
      'Premium trolleys, duffles and backpacks built for every journey — manufacturer-direct prices.',
    cta: 'Shop Travel',
    href: '/category/Travel%20Bags%20%26%20Trolleys',
  },
  {
    image: '/hero/hero-handbags.png',
    align: 'right',
    eyebrow: 'Handbags & Totes',
    title: 'Carry Your Story in Style',
    subtitle:
      'Elegant handbags from Lavie, Baggit and N Kumar Originals for every occasion.',
    cta: 'Shop Handbags',
    href: '/category/Handbags',
  },
  {
    image: '/hero/hero-backpacks.png',
    align: 'left',
    eyebrow: 'Work & Everyday',
    title: 'Built for the Daily Grind',
    subtitle:
      'Laptop backpacks and office bags that blend function with understated luxury.',
    cta: 'Shop Backpacks',
    href: '/category/Backpacks',
  },
]

export function HeroCarousel() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(
    () => setCurrent((c) => (c + 1) % slides.length),
    [],
  )
  const prev = () =>
    setCurrent((c) => (c - 1 + slides.length) % slides.length)

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="relative w-full bg-background">
      <div className="relative mx-auto max-w-7xl px-4 pt-4">
        <div className="relative aspect-4/5 overflow-hidden rounded-3xl sm:aspect-16/9 lg:aspect-21/9">
          {slides.map((slide, i) => (
            <div
              key={slide.title}
              className={cn(
                'absolute inset-0 transition-opacity duration-700 ease-in-out',
                i === current ? 'opacity-100' : 'pointer-events-none opacity-0',
              )}
              aria-hidden={i !== current}
            >
              <Image
                src={slide.image || '/placeholder.svg'}
                alt={slide.title}
                fill
                priority={i === 0}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
              <div
                className={cn(
                  'absolute inset-0',
                  slide.align === 'left'
                    ? 'bg-linear-to-r from-primary/85 via-primary/45 to-transparent'
                    : 'bg-linear-to-l from-primary/85 via-primary/45 to-transparent',
                )}
              />
              <div
                className={cn(
                  'absolute inset-0 flex flex-col justify-center gap-4 p-6 sm:p-10 lg:p-16',
                  slide.align === 'left' ? 'items-start' : 'items-end text-right',
                )}
              >
                <div
                  className={cn(
                    'max-w-lg',
                    slide.align === 'right' && 'ml-auto',
                  )}
                >
                  <span className="inline-block rounded-full bg-gold px-3 py-1 text-xs font-semibold tracking-wide text-gold-foreground uppercase">
                    {slide.eyebrow}
                  </span>
                  <h1 className="mt-4 font-serif text-3xl font-bold text-primary-foreground text-balance sm:text-4xl lg:text-5xl">
                    {slide.title}
                  </h1>
                  <p className="mt-3 text-sm text-primary-foreground/85 text-pretty sm:text-base">
                    {slide.subtitle}
                  </p>
                  <div
                    className={cn(
                      'mt-6 flex gap-3',
                      slide.align === 'right' && 'justify-end',
                    )}
                  >
                    <Link
                      href={slide.href}
                      className={cn(
                        buttonVariants({ size: 'lg' }),
                        'bg-gold text-gold-foreground hover:bg-gold/90',
                      )}
                    >
                      {slide.cta}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Controls */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 text-foreground shadow-md backdrop-blur transition-colors hover:bg-background sm:flex"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 text-foreground shadow-md backdrop-blur transition-colors hover:bg-background sm:flex"
          >
            <ChevronRight className="size-5" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={cn(
                  'h-2 rounded-full transition-all',
                  i === current
                    ? 'w-6 bg-gold'
                    : 'w-2 bg-primary-foreground/60 hover:bg-primary-foreground',
                )}
              />
            ))}
          </div>
        </div>

        {/* Search / filter bar */}
        <form
          action="/category/Backpacks"
          className="relative z-10 mx-auto -mt-6 flex max-w-3xl items-center gap-2 rounded-2xl border border-border bg-card p-2 shadow-xl sm:-mt-7"
        >
          <Search className="ml-2 size-5 shrink-0 text-muted-foreground" />
          <Input
            type="search"
            name="q"
            placeholder="Search bags, brands, categories..."
            className="h-10 flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0"
            aria-label="Search products"
          />
          <Button size="lg" type="submit" className="shrink-0">
            Search
          </Button>
        </form>
      </div>
    </section>
  )
}
