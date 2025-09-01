"use client"

import { SiteHeader } from "@/components/site-header"
import { useCart } from "@/components/cart-context"
import { formatCurrency } from "@/lib/format"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export default function CartPage() {
  const { items, cartTotal, setQuantity, removeFromCart, clearCart } = useCart()

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <h1 className="text-2xl font-semibold mb-4">Your Cart</h1>

        {items.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>Cart is empty</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Browse products and add them to your cart.</p>
            </CardContent>
            <CardFooter>
              <Link href="/">
                <Button>Continue Shopping</Button>
              </Link>
            </CardFooter>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="md:col-span-2 space-y-4">
              {items.map((item) => (
                <Card key={item.product.id}>
                  <CardContent className="flex items-start gap-4 p-4">
                    <img
                      src={item.product.image || "/placeholder.svg?height=180&width=240&query=product image"}
                      alt={item.product.name}
                      className="h-24 w-32 rounded object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h2 className="font-semibold">{item.product.name}</h2>
                          <p className="text-sm text-muted-foreground line-clamp-2">{item.product.description}</p>
                        </div>
                        <button
                          className="text-sm text-muted-foreground hover:text-destructive"
                          onClick={() => removeFromCart(item.product.id)}
                          aria-label={`Remove ${item.product.name}`}
                        >
                          Remove
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <label htmlFor={`qty-${item.product.id}`} className="text-sm">
                            Qty
                          </label>
                          <Input
                            id={`qty-${item.product.id}`}
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(e) => setQuantity(item.product.id, Math.max(1, Number(e.target.value || 1)))}
                            className="w-24"
                          />
                        </div>
                        <div className="font-medium">{formatCurrency(item.product.price * item.quantity)}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">{formatCurrency(cartTotal)}</span>
                </div>
                <p className="text-xs text-muted-foreground">Taxes and shipping are calculated at checkout.</p>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Link href="/checkout" className="w-full">
                  <Button className="w-full">Checkout</Button>
                </Link>
                <Button variant="outline" onClick={clearCart}>
                  Clear
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
