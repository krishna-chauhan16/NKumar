'use client'

import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react'
import type { Product } from '@/lib/products'

export type CartItem = {
  id: string
  slug: string
  name: string
  brand: string
  price: number
  image: string
  color?: string
  quantity: number
}

type CartState = { items: CartItem[] }

type CartAction =
  | { type: 'add'; product: Product; color?: string; quantity?: number }
  | { type: 'remove'; id: string; color?: string }
  | { type: 'setQty'; id: string; color?: string; quantity: number }
  | { type: 'clear' }

function lineKey(id: string, color?: string) {
  return `${id}__${color ?? 'default'}`
}

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      const key = lineKey(action.product.id, action.color)
      const qty = action.quantity ?? 1
      const existing = state.items.find(
        (i) => lineKey(i.id, i.color) === key,
      )
      if (existing) {
        return {
          items: state.items.map((i) =>
            lineKey(i.id, i.color) === key
              ? { ...i, quantity: i.quantity + qty }
              : i,
          ),
        }
      }
      return {
        items: [
          ...state.items,
          {
            id: action.product.id,
            slug: action.product.slug,
            name: action.product.name,
            brand: action.product.brand,
            price: action.product.price,
            image: action.product.image,
            color: action.color,
            quantity: qty,
          },
        ],
      }
    }
    case 'remove':
      return {
        items: state.items.filter(
          (i) => lineKey(i.id, i.color) !== lineKey(action.id, action.color),
        ),
      }
    case 'setQty':
      return {
        items: state.items
          .map((i) =>
            lineKey(i.id, i.color) === lineKey(action.id, action.color)
              ? { ...i, quantity: Math.max(1, action.quantity) }
              : i,
          )
          .filter((i) => i.quantity > 0),
      }
    case 'clear':
      return { items: [] }
    default:
      return state
  }
}

type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (product: Product, color?: string, quantity?: number) => void
  removeItem: (id: string, color?: string) => void
  setQuantity: (id: string, quantity: number, color?: string) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] })
  const [isOpen, setIsOpen] = useState(false)

  const value = useMemo<CartContextValue>(() => {
    const count = state.items.reduce((n, i) => n + i.quantity, 0)
    const subtotal = state.items.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0,
    )
    return {
      items: state.items,
      count,
      subtotal,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem: (product, color, quantity) => {
        dispatch({ type: 'add', product, color, quantity })
        setIsOpen(true)
      },
      removeItem: (id, color) => dispatch({ type: 'remove', id, color }),
      setQuantity: (id, quantity, color) =>
        dispatch({ type: 'setQty', id, quantity, color }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [state.items, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
