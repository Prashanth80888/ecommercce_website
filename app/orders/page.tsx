"use client"

import { SiteHeader } from "@/components/site-header"
import { useCart } from "@/components/cart-context"
import { formatCurrency } from "@/lib/format"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useSearchParams } from "next/navigation"

export default function OrdersPage() {
  const { getOrders, user } = useCart()
  const orders = getOrders()
  const search = useSearchParams()
  const placed = search.get("placed")

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <div className="mb-4">
          <h1 className="text-2xl font-semibold">Order History</h1>
          <p className="text-muted-foreground">{user ? `Signed in as ${user.email}` : "Guest orders"}</p>
          {placed && (
            <p role="status" className="mt-2 text-sm text-green-600">
              Order {placed} placed successfully!
            </p>
          )}
        </div>

        {orders.length === 0 ? (
          <p className="text-muted-foreground">No orders found.</p>
        ) : (
          <div className="space-y-4">
            {orders
              .slice()
              .reverse()
              .map((o) => (
                <Card key={o.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Order {o.id}</span>
                      <span className="text-base font-semibold">{formatCurrency(o.total)}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-muted-foreground">
                      <p>
                        Placed on {new Date(o.createdAt).toLocaleString()} by {o.customer.name} ({o.customer.email})
                      </p>
                    </div>
                    <ul className="mt-3 space-y-1">
                      {o.items.map((i) => (
                        <li key={i.product.id} className="flex items-center justify-between text-sm">
                          <span>
                            {i.product.name} × {i.quantity}
                          </span>
                          <span>{formatCurrency(i.product.price * i.quantity)}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
          </div>
        )}
      </main>
    </div>
  )
}
