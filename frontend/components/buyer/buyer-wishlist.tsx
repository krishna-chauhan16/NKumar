'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag, Trash2, ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { products, Product } from '@/lib/products'
import { useCart } from '@/components/store/cart-context'
import { toast } from 'sonner'

export function BuyerWishlist() {
  const [wishlist, setWishlist] = useState<Product[]>([
    products[0], // VIP Skybird
    products[1], // N Kumar Heritage Leather Backpack
    products[3], // Classic Leather Wallet
    products[7], // Kamiliant Harbour Checkin
  ])
  const { addItem } = useCart()

  const handleAddToCart = (product: Product) => {
    addItem(product, product.colors[0] || '#1F2937')
    toast.success(`Added "${product.name}" to cart!`)
  }

  const handleRemove = (id: string, name: string) => {
    setWishlist((prev) => prev.filter((p) => p.id !== id))
    toast.info(`Removed "${name}" from your wishlist`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-bold text-foreground flex items-center gap-2">
            My Saved Bags & Luggage
            <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 text-xs font-bold text-rose-600">
              {wishlist.length} Items
            </span>
          </h2>
          <p className="text-xs text-muted-foreground">
            Items you saved for later. Prices and stock update in real-time.
          </p>
        </div>

        {wishlist.length > 0 && (
          <Button
            size="sm"
            onClick={() => {
              wishlist.forEach((p) => addItem(p, p.colors[0] || '#1F2937'))
              toast.success(`Moved all ${wishlist.length} items to shopping cart!`)
            }}
            className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground font-semibold"
          >
            <ShoppingBag className="size-3.5" />
            Add All to Cart
          </Button>
        )}
      </div>

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {wishlist.map((product) => {
            const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100)
            return (
              <div
                key={product.id}
                className="group relative flex flex-col rounded-2xl border border-border bg-card overflow-hidden transition-all hover:border-primary/40 hover:shadow-md"
              >
                {/* Badge & Remove */}
                <div className="absolute top-2.5 left-2.5 z-10 flex gap-1">
                  {product.badge && (
                    <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-gold-foreground uppercase tracking-wide">
                      {product.badge}
                    </span>
                  )}
                  {discount > 0 && (
                    <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white">
                      {discount}% OFF
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleRemove(product.id, product.name)}
                  aria-label="Remove from wishlist"
                  className="absolute top-2.5 right-2.5 z-10 flex size-8 items-center justify-center rounded-full bg-background/80 text-muted-foreground backdrop-blur hover:bg-rose-500 hover:text-white transition-colors"
                >
                  <Trash2 className="size-3.5" />
                </button>

                {/* Product Image */}
                <Link
                  href={`/product/${product.slug}`}
                  className="relative aspect-square w-full bg-secondary/30 overflow-hidden flex items-center justify-center"
                >
                  <Image
                    src={product.image || '/placeholder.svg'}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 p-4 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      {product.brand} • {product.category}
                    </span>
                    <Link
                      href={`/product/${product.slug}`}
                      className="block font-semibold text-xs text-foreground hover:text-primary transition-colors line-clamp-2 mt-0.5"
                    >
                      {product.name}
                    </Link>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-bold text-foreground">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-muted-foreground line-through">
                        ₹{product.mrp.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <Button
                        size="xs"
                        variant="outline"
                        onClick={() => handleAddToCart(product)}
                        className="h-8 text-[11px] font-semibold gap-1 text-primary border-primary/30 hover:bg-primary/10"
                      >
                        <ShoppingBag className="size-3" />
                        Add to Cart
                      </Button>
                      <Link
                        href={`/product/${product.slug}`}
                        className="inline-flex items-center justify-center h-8 rounded-lg bg-secondary text-[11px] font-semibold text-foreground hover:bg-secondary/70 transition-colors"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border p-14 text-center text-muted-foreground">
          <Heart className="size-10 mx-auto opacity-40 mb-2" />
          <h3 className="font-semibold text-base text-foreground">Your Wishlist is Empty</h3>
          <p className="text-xs text-muted-foreground mt-1 max-w-sm mx-auto">
            Browse our collection of handcrafted leather bags, travel luggage, and school backpacks to save your favorites!
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Start Exploring
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      )}
    </div>
  )
}
