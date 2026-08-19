import Link from 'next/link'
import { brands } from '@/lib/products'

function brandHref(name: string) {
  return `/category/Backpacks?brand=${encodeURIComponent(name)}`
}

export function BrandSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
      <div className="mb-8 flex flex-col items-center text-center">
        <span className="text-xs font-semibold tracking-widest text-accent uppercase">
          Trusted Brands, One Roof
        </span>
        <h2 className="mt-2 font-serif text-3xl font-bold text-foreground text-balance sm:text-4xl">
          Shop by Brand
        </h2>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground text-pretty">
          A curated multibrand showroom — plus our own in-house manufactured
          line, N Kumar Originals.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {brands.map((brand) => {
          const isOwn = brand.name === 'N Kumar Originals'
          return (
            <Link
              key={brand.name}
              href={brandHref(brand.name)}
              className={
                isOwn
                  ? 'group flex flex-col items-center justify-center gap-2 rounded-2xl border border-gold/40 bg-primary p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg'
                  : 'group flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg'
              }
            >
              <span
                className={
                  isOwn
                    ? 'font-serif text-xl font-bold text-primary-foreground'
                    : 'font-serif text-xl font-bold text-primary transition-colors group-hover:text-accent'
                }
              >
                {brand.name === 'N Kumar Originals' ? 'N Kumar' : brand.name}
              </span>
              <span
                className={
                  isOwn
                    ? 'text-xs font-medium text-gold'
                    : 'text-xs text-muted-foreground'
                }
              >
                {isOwn ? 'Originals · In-house' : brand.tagline}
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
