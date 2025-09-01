"use client"

import type React from "react"

import { createContext, useContext, useEffect, useMemo, useState } from "react"
import type { CartItem, Product, Order, CustomerInfo } from "@/lib/types"

type User = { email: string; name: string }

type CartContextValue = {
  items: CartItem[]
  cartCount: number
  cartTotal: number
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string) => void
  setQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  user: User | null
  login: (email: string, name: string) => void
  logout: () => void
  placeOrder: (customer: CustomerInfo) => Order
  getOrders: () => Order[]
}

const CartContext = createContext<CartContextValue | null>(null)

const CART_KEY = "mini_cart_v1"
const USER_KEY = "mini_user_v1"
const ORDERS_KEY = "mini_orders_v1"

function loadFromLS<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function saveToLS<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignore
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    setItems(loadFromLS<CartItem[]>(CART_KEY, []))
    setUser(loadFromLS<User | null>(USER_KEY, null))
  }, [])

  useEffect(() => {
    saveToLS(CART_KEY, items)
  }, [items])

  useEffect(() => {
    saveToLS(USER_KEY, user)
  }, [user])

  const cartCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items])
  const cartTotal = useMemo(() => items.reduce((sum, i) => sum + i.quantity * i.product.price, 0), [items])

  function addToCart(product: Product, quantity = 1) {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity }
        return next
      }
      return [...prev, { product, quantity }]
    })
  }

  function removeFromCart(productId: string) {
    setItems((prev) => prev.filter((i) => i.product.id !== productId))
  }

  function setQuantity(productId: string, quantity: number) {
    setItems((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i)).filter((i) => i.quantity > 0),
    )
  }

  function clearCart() {
    setItems([])
  }

  function login(email: string, name: string) {
    setUser({ email, name })
  }

  function logout() {
    setUser(null)
  }

  function placeOrder(customer: CustomerInfo): Order {
    const order: Order = {
      id: `ord_${Math.random().toString(36).slice(2, 10)}`,
      items,
      total: cartTotal,
      customer,
      createdAt: new Date().toISOString(),
      userEmail: user?.email,
    }
    const all = loadFromLS<Order[]>(ORDERS_KEY, [])
    all.push(order)
    saveToLS(ORDERS_KEY, all)
    clearCart()
    return order
  }

  function getOrders(): Order[] {
    const all = loadFromLS<Order[]>(ORDERS_KEY, [])
    if (!user) return all.filter((o) => !o.userEmail)
    return all.filter((o) => o.userEmail === user.email)
  }

  const value: CartContextValue = {
    items,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    setQuantity,
    clearCart,
    user,
    login,
    logout,
    placeOrder,
    getOrders,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
