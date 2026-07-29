'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag, Star } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  discountPercent,
  formatPrice,
  type Product,
} from '@/lib/products'
import { useCart } from './cart-context'

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [wishlisted, setWishlisted] = useState(false)
  const discount = discountPercent(product.price, product.mrp)

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-secondary/50"
      >
        <Image
          src={product.image || '/placeholder.svg'}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge ? (
            <Badge className="bg-gold text-gold-foreground shadow-sm">
              {product.badge}
            </Badge>
          ) : discount > 0 ? (
            <Badge className="bg-gold text-gold-foreground shadow-sm">
              {discount}% OFF
            </Badge>
          ) : null}
        </div>
      </Link>

      <button
        type="button"
        onClick={() => setWishlisted((v) => !v)}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={wishlisted}
        className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm backdrop-blur transition-colors hover:bg-background"
      >
        <Heart
          className={cn(
            'size-4 transition-all',
            wishlisted && 'fill-destructive text-destructive',
          )}
        />
      </button>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-wide text-accent uppercase">
            {product.brand}
          </span>
          <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <Star className="size-3 fill-gold text-gold" />
            {product.rating}
          </span>
        </div>

        <Link href={`/product/${product.slug}`} className="flex-1">
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground text-pretty transition-colors group-hover:text-primary">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-end gap-2">
          <span className="text-lg font-bold text-primary">
            {formatPrice(product.price)}
          </span>
          {product.mrp > product.price && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.mrp)}
            </span>
          )}
        </div>

        <Button
          className="mt-1 w-full"
          size="lg"
          onClick={() => addItem(product)}
        >
          <ShoppingBag className="size-4" />
          Add to Cart
        </Button>
      </div>
    </div>
  )
}
