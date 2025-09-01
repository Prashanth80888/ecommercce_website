"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCart } from "./cart-context"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const pathname = usePathname()
  const { cartCount, user, logout } = useCart()

  return (
    <header className="w-full border-b bg-background">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold text-xl text-primary">
          Mini Store
          <span className="sr-only">Home</span>
        </Link>

        <nav className="flex items-center gap-4">
          <Link
            href="/"
            className={cn(
              "text-sm hover:text-primary transition-colors",
              pathname === "/" ? "text-primary" : "text-muted-foreground",
            )}
          >
            Products
          </Link>
          <Link
            href="/cart"
            className={cn(
              "text-sm hover:text-primary transition-colors",
              pathname?.startsWith("/cart") ? "text-primary" : "text-muted-foreground",
            )}
            aria-label="View cart"
          >
            Cart ({cartCount})
          </Link>
          <Link
            href="/orders"
            className={cn(
              "text-sm hover:text-primary transition-colors",
              pathname?.startsWith("/orders") ? "text-primary" : "text-muted-foreground",
            )}
          >
            Orders
          </Link>

          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground hidden sm:inline">{user.name}</span>
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </div>
          ) : (
            <Link href="/login">
              <Button size="sm">Login</Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
