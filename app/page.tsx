"use client"

import { useMemo, useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { PRODUCTS, CATEGORIES } from "@/lib/products"
import type { Product } from "@/lib/types"
import { ProductCard } from "@/components/product-card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function HomePage() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<string>("All")
  const [min, setMin] = useState<string>("")
  const [max, setMax] = useState<string>("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PRODUCTS.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q))
      const matchesCategory = category === "All" || p.category === category
      const priceOk = (min === "" || p.price >= Number(min)) && (max === "" || p.price <= Number(max))
      return matchesQuery && matchesCategory && priceOk
    })
  }, [query, category, min, max])

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <section className="mb-6">
          <h1 className="text-2xl font-semibold text-pretty">Discover products</h1>
          <p className="text-muted-foreground">Search, filter, and add items to your cart.</p>
        </section>

        <section aria-label="Filters" className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
          <div className="md:col-span-2">
            <Label htmlFor="search">Search</Label>
            <Input
              id="search"
              placeholder="Search by name, description, or tag"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div>
            <Label className="mb-2 block">Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v)}>
              <SelectTrigger>
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label htmlFor="min">Min</Label>
              <Input
                id="min"
                type="number"
                min={0}
                value={min}
                onChange={(e) => setMin(e.target.value)}
                placeholder="0"
                inputMode="decimal"
              />
            </div>
            <div>
              <Label htmlFor="max">Max</Label>
              <Input
                id="max"
                type="number"
                min={0}
                value={max}
                onChange={(e) => setMax(e.target.value)}
                placeholder="500"
                inputMode="decimal"
              />
            </div>
          </div>
        </section>

        <section aria-label="Product results">
          {filtered.length === 0 ? (
            <p className="text-muted-foreground">No products match your filters.</p>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p: Product) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
