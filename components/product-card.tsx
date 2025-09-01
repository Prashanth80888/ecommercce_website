"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { formatCurrency } from "@/lib/format"
import type { Product } from "@/lib/types"
import { useCart } from "./cart-context"

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()
  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle className="text-balance">{product.name}</CardTitle>
        <CardDescription className="line-clamp-2">{product.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-md">
          <Image
            src={product.image || "/placeholder.svg?height=300&width=400&query=product image"}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <p className="text-lg font-semibold">{formatCurrency(product.price)}</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={() => addToCart(product, 1)} aria-label={`Add ${product.name} to cart`}>
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}
