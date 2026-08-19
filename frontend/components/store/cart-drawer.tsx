'use client'

import Image from 'next/image'
import { Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { formatPrice } from '@/lib/products'
import { useCart } from './cart-context'

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    openCart,
    subtotal,
    count,
    setQuantity,
    removeItem,
  } = useCart()

  const freeShippingThreshold = 2999
  const remaining = Math.max(0, freeShippingThreshold - subtotal)

  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open) => (open ? openCart() : closeCart())}
    >
      <SheetContent className="w-full gap-0 sm:max-w-md">
        <SheetHeader className="border-b border-border">
          <SheetTitle className="flex items-center gap-2 text-lg font-serif">
            <ShoppingBag className="size-5 text-primary" />
            Your Cart ({count})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-secondary">
              <ShoppingBag className="size-7 text-muted-foreground" />
            </div>
            <p className="font-medium text-foreground">Your cart is empty</p>
            <p className="text-sm text-muted-foreground">
              Add some bags to get started.
            </p>
            <Button variant="outline" size="lg" onClick={closeCart}>
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-3">
              {remaining > 0 ? (
                <div className="mb-3 flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-xs text-secondary-foreground">
                  <Truck className="size-4 text-accent" />
                  <span>
                    Add{' '}
                    <strong>{formatPrice(remaining)}</strong> more for free
                    shipping!
                  </span>
                </div>
              ) : (
                <div className="mb-3 flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-xs text-secondary-foreground">
                  <Truck className="size-4 text-accent" />
                  <span>You&apos;ve unlocked free shipping!</span>
                </div>
              )}

              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li
                    key={`${item.id}-${item.color ?? 'd'}`}
                    className="flex gap-3 rounded-xl border border-border p-2.5"
                  >
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-secondary/50">
                      <Image
                        src={item.image || '/placeholder.svg'}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-semibold tracking-wide text-accent uppercase">
                            {item.brand}
                          </p>
                          <p className="line-clamp-2 text-sm font-medium leading-snug text-foreground">
                            {item.name}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id, item.color)}
                          aria-label="Remove item"
                          className="text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center rounded-lg border border-border">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              setQuantity(
                                item.id,
                                item.quantity - 1,
                                item.color,
                              )
                            }
                            className="flex size-7 items-center justify-center text-foreground transition-colors hover:bg-muted"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                              setQuantity(
                                item.id,
                                item.quantity + 1,
                                item.color,
                              )
                            }
                            className="flex size-7 items-center justify-center text-foreground transition-colors hover:bg-muted"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-primary">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="text-lg font-bold text-primary">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <Button className="w-full" size="lg">
                Proceed to Checkout
              </Button>
              <Separator className="my-3" />
              <p className="text-center text-xs text-muted-foreground">
                Taxes and shipping calculated at checkout
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
