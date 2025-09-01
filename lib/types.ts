export type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  tags?: string[]
}

export type CartItem = {
  product: Product
  quantity: number
}

export type CustomerInfo = {
  name: string
  email: string
  address: string
  city: string
  postalCode: string
  country: string
}

export type Order = {
  id: string
  items: CartItem[]
  total: number
  customer: CustomerInfo
  createdAt: string
  userEmail?: string
}
