import type { Product } from "./types"

export const CATEGORIES = ["All", "Electronics", "Home", "Fitness", "Books", "Fashion"] as const

export const PRODUCTS: Product[] = [
  {
    id: "p-1",
    name: "Wireless Headphones",
    description: "Noise-cancelling over-ear headphones with 30h battery life.",
    price: 129.99,
    image: "/wireless-headphones.png",
    category: "Electronics",
    tags: ["audio", "bluetooth"],
  },
  {
    id: "p-2",
    name: "Smartwatch Pro",
    description: "Track fitness, notifications, and sleep with a vibrant AMOLED display.",
    price: 199.0,
    image: "/smartwatch-product.png",
    category: "Electronics",
    tags: ["wearable", "fitness"],
  },
  {
    id: "p-3",
    name: "Ergonomic Office Chair",
    description: "Lumbar support and breathable mesh for all-day comfort.",
    price: 249.5,
    image: "/ergonomic-office-chair-product.png",
    category: "Home",
  },
  {
    id: "p-4",
    name: "Adjustable Dumbbells",
    description: "Save space with weights adjustable from 5–52.5 lbs.",
    price: 159.99,
    image: "/adjustable-dumbbells-product.png",
    category: "Fitness",
    tags: ["strength"],
  },
  {
    id: "p-5",
    name: "Minimalist Backpack",
    description: "Sleek 20L backpack with padded laptop sleeve and weatherproof fabric.",
    price: 89.99,
    image: "/minimalist-backpack-product.png",
    category: "Fashion",
  },
  {
    id: "p-6",
    name: "Learning TypeScript",
    description: "Hands-on guide to mastering TypeScript for modern web apps.",
    price: 39.0,
    image: "/typescript-book-cover.png",
    category: "Books",
    tags: ["programming"],
  },
]
