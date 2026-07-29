import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { products } from '@/lib/products'
import { ProductCard } from './product-card'

export function FeaturedProducts() {
  const featured = products.slice(0, 8)

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
      <div className="mb-8 flex flex-col items-end justify-between gap-4 sm:flex-row">
        <div>
          <span className="text-xs font-semibold tracking-widest text-accent uppercase">
            Handpicked For You
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-foreground text-balance sm:text-4xl">
            Featured Products
          </h2>
        </div>
        <Link
          href="/category/Backpacks"
          className="flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
        >
          View all products
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
