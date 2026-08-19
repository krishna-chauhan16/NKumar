import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { categories } from '@/lib/products'

export function CategorySection() {
  return (
    <section className="bg-secondary/40 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex flex-col items-end justify-between gap-4 sm:flex-row">
          <div>
            <span className="text-xs font-semibold tracking-widest text-accent uppercase">
              Find Your Fit
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-foreground text-balance sm:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/category/Backpacks"
            className="flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
          >
            View all categories
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <Link
              key={cat.name}
              href={`/category/${encodeURIComponent(cat.name)}`}
              className={
                i === 0
                  ? 'group relative col-span-2 flex min-h-56 flex-col justify-end overflow-hidden rounded-2xl bg-card shadow-sm transition-all duration-300 hover:shadow-xl md:row-span-2 md:min-h-full'
                  : 'group relative flex min-h-56 flex-col justify-end overflow-hidden rounded-2xl bg-card shadow-sm transition-all duration-300 hover:shadow-xl'
              }
            >
              <Image
                src={cat.image || '/placeholder.svg'}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary/85 via-primary/25 to-transparent" />
              <div className="relative p-4">
                <h3 className="font-serif text-lg font-bold text-primary-foreground text-balance">
                  {cat.name}
                </h3>
                <p className="text-xs text-primary-foreground/80">
                  {cat.blurb}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-gold">
                  Shop now
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
