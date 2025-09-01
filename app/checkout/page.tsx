"use client"

import type React from "react"

import { SiteHeader } from "@/components/site-header"
import { useCart } from "@/components/cart-context"
import { formatCurrency } from "@/lib/format"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function CheckoutPage() {
  const router = useRouter()
  const { items, cartTotal, placeOrder } = useCart()
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  })

  const errors = useMemo(() => {
    return {
      name: form.name.trim() === "" ? "Name is required" : "",
      email: form.email.trim() === "" ? "Email is required" : !validateEmail(form.email) ? "Enter a valid email" : "",
      address: form.address.trim() === "" ? "Address is required" : "",
      city: form.city.trim() === "" ? "City is required" : "",
      postalCode: form.postalCode.trim() === "" ? "Postal code is required" : "",
      country: form.country.trim() === "" ? "Country is required" : "",
    }
  }, [form])

  const isValid = Object.values(errors).every((e) => e === "")

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTouched({
      name: true,
      email: true,
      address: true,
      city: true,
      postalCode: true,
      country: true,
    })
    if (!isValid || items.length === 0) return
    const order = placeOrder(form)
    router.push(`/orders?placed=${order.id}`)
  }

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <h1 className="text-2xl font-semibold mb-4">Checkout</h1>

        {items.length === 0 ? (
          <p className="text-muted-foreground">Your cart is empty.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Shipping details</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={onSubmit} className="grid grid-cols-1 gap-4">
                  <div>
                    <Label htmlFor="name">Full name</Label>
                    <Input
                      id="name"
                      value={form.name}
                      onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      aria-invalid={!!errors.name && touched.name}
                    />
                    {touched.name && errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      aria-invalid={!!errors.email && touched.email}
                    />
                    {touched.email && errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={form.address}
                      onBlur={() => setTouched((t) => ({ ...t, address: true }))}
                      onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                      aria-invalid={!!errors.address && touched.address}
                    />
                    {touched.address && errors.address && (
                      <p className="text-sm text-destructive mt-1">{errors.address}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={form.city}
                        onBlur={() => setTouched((t) => ({ ...t, city: true }))}
                        onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                        aria-invalid={!!errors.city && touched.city}
                      />
                      {touched.city && errors.city && <p className="text-sm text-destructive mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Postal Code</Label>
                      <Input
                        id="postalCode"
                        value={form.postalCode}
                        onBlur={() => setTouched((t) => ({ ...t, postalCode: true }))}
                        onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))}
                        aria-invalid={!!errors.postalCode && touched.postalCode}
                      />
                      {touched.postalCode && errors.postalCode && (
                        <p className="text-sm text-destructive mt-1">{errors.postalCode}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        value={form.country}
                        onBlur={() => setTouched((t) => ({ ...t, country: true }))}
                        onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
                        aria-invalid={!!errors.country && touched.country}
                      />
                      {touched.country && errors.country && (
                        <p className="text-sm text-destructive mt-1">{errors.country}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button type="submit">Place Order</Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {items.map((i) => (
                  <div key={i.product.id} className="flex items-center justify-between text-sm">
                    <span>
                      {i.product.name} × {i.quantity}
                    </span>
                    <span className="font-medium">{formatCurrency(i.product.price * i.quantity)}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between border-t pt-2 font-semibold">
                  <span>Total</span>
                  <span>{formatCurrency(cartTotal)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <p className="text-xs text-muted-foreground">This is a demo checkout. No real payment is processed.</p>
              </CardFooter>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
