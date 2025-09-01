"use client"

import type React from "react"

import { SiteHeader } from "@/components/site-header"
import { useCart } from "@/components/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function LoginPage() {
  const router = useRouter()
  const { user, login } = useCart()
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim() || !name.trim()) return
    login(email.trim(), name.trim())
    router.push("/orders")
  }

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-primary text-primary-foreground p-8">
            <h1 className="text-2xl font-semibold text-balance">Welcome to Mini Store</h1>
            <p className="mt-2 text-sm/6 opacity-90">
              Sign in to view your orders, save checkout details, and keep your cart in sync across visits.
            </p>
            <ul className="mt-6 space-y-2 text-sm/6">
              <li>• Fast, secure, and private — stored locally for this demo</li>
              <li>• View your complete order history</li>
              <li>• A better checkout experience</li>
            </ul>
          </div>

          <Card className="md:ml-auto">
            <CardHeader>
              <CardTitle>{user ? "You are logged in" : "Sign in to view orders"}</CardTitle>
            </CardHeader>
            <CardContent>
              {user ? (
                <p className="text-muted-foreground">Welcome back, {user.name}.</p>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full name</Label>
                    <Input id="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Sign In
                  </Button>
                </form>
              )}
            </CardContent>
            <CardFooter>
              <p className="text-xs text-muted-foreground">This is a demo login stored locally for order history.</p>
            </CardFooter>
          </Card>
        </section>
      </main>
    </div>
  )
}
