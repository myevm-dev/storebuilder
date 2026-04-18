// Mock data store - will be replaced with Firebase later

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: "customer" | "store_owner" | "site_admin"
  createdAt: string
}

export interface Product {
  id: string
  storeId: string
  name: string
  description: string
  price: number
  images: string[]
  category: string
  type: "digital" | "physical"
  inventory: number
  shippingOptions?: ShippingOption[]
  digitalDownloadUrl?: string
  createdAt: string
}

export interface ShippingOption {
  id: string
  name: string
  price: number
  estimatedDays: string
}

export interface Store {
  id: string
  ownerId: string
  name: string
  slug: string
  description: string
  logo?: string
  banner?: string
  category: string
  createdAt: string
  isActive: boolean
}

export interface Order {
  id: string
  storeId: string
  customerId: string
  customerName: string
  customerEmail: string
  items: OrderItem[]
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  shippingAddress?: Address
  shippingOption?: ShippingOption
  createdAt: string
  updatedAt: string
}

export interface OrderItem {
  productId: string
  productName: string
  quantity: number
  price: number
  type: "digital" | "physical"
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface CartItem {
  productId: string
  storeId: string
  quantity: number
}

// Mock Data
export const mockUsers: User[] = [
  {
    id: "user-1",
    name: "John Doe",
    email: "john@example.com",
    role: "customer",
    createdAt: "2024-01-15",
  },
  {
    id: "user-2",
    name: "Jane Smith",
    email: "jane@example.com",
    role: "store_owner",
    createdAt: "2024-01-10",
  },
  {
    id: "admin-1",
    name: "Site Admin",
    email: "admin@storefront.com",
    role: "site_admin",
    createdAt: "2024-01-01",
  },
]

export const mockStores: Store[] = [
  {
    id: "store-1",
    ownerId: "user-2",
    name: "Tech Gadgets Pro",
    slug: "tech-gadgets-pro",
    description: "Premium tech accessories and gadgets for the modern lifestyle",
    category: "Electronics",
    createdAt: "2024-01-10",
    isActive: true,
  },
  {
    id: "store-2",
    ownerId: "user-2",
    name: "Digital Assets Hub",
    slug: "digital-assets-hub",
    description: "High-quality digital templates, assets, and resources",
    category: "Digital Products",
    createdAt: "2024-02-01",
    isActive: true,
  },
  {
    id: "store-3",
    ownerId: "user-1",
    name: "Handmade Crafts",
    slug: "handmade-crafts",
    description: "Beautiful handcrafted items made with love",
    category: "Crafts",
    createdAt: "2024-02-15",
    isActive: true,
  },
]

export const mockProducts: Product[] = [
  {
    id: "prod-1",
    storeId: "store-1",
    name: "Wireless Bluetooth Earbuds",
    description: "Premium sound quality with noise cancellation and 24-hour battery life",
    price: 79.99,
    images: [],
    category: "Audio",
    type: "physical",
    inventory: 150,
    shippingOptions: [
      { id: "ship-1", name: "Standard Shipping", price: 5.99, estimatedDays: "5-7" },
      { id: "ship-2", name: "Express Shipping", price: 12.99, estimatedDays: "2-3" },
      { id: "ship-3", name: "Overnight", price: 24.99, estimatedDays: "1" },
    ],
    createdAt: "2024-01-15",
  },
  {
    id: "prod-2",
    storeId: "store-1",
    name: "USB-C Hub 7-in-1",
    description: "Expand your laptop with HDMI, USB-A, SD card, and more",
    price: 49.99,
    images: [],
    category: "Accessories",
    type: "physical",
    inventory: 75,
    shippingOptions: [
      { id: "ship-1", name: "Standard Shipping", price: 4.99, estimatedDays: "5-7" },
      { id: "ship-2", name: "Express Shipping", price: 9.99, estimatedDays: "2-3" },
    ],
    createdAt: "2024-01-20",
  },
  {
    id: "prod-3",
    storeId: "store-2",
    name: "UI Kit Pro - 500+ Components",
    description: "Complete design system with Figma and Sketch files",
    price: 149.99,
    images: [],
    category: "Design",
    type: "digital",
    inventory: 999,
    digitalDownloadUrl: "https://example.com/download/ui-kit",
    createdAt: "2024-02-01",
  },
  {
    id: "prod-4",
    storeId: "store-2",
    name: "Icon Pack - 1000 Icons",
    description: "Modern icon set in SVG, PNG, and web font formats",
    price: 29.99,
    images: [],
    category: "Design",
    type: "digital",
    inventory: 999,
    digitalDownloadUrl: "https://example.com/download/icons",
    createdAt: "2024-02-05",
  },
  {
    id: "prod-5",
    storeId: "store-3",
    name: "Handwoven Basket Set",
    description: "Set of 3 beautiful handwoven storage baskets",
    price: 65.00,
    images: [],
    category: "Home Decor",
    type: "physical",
    inventory: 20,
    shippingOptions: [
      { id: "ship-1", name: "Standard Shipping", price: 8.99, estimatedDays: "7-10" },
      { id: "ship-2", name: "Express Shipping", price: 15.99, estimatedDays: "3-5" },
    ],
    createdAt: "2024-02-15",
  },
  {
    id: "prod-6",
    storeId: "store-1",
    name: "Smart Watch Pro",
    description: "Advanced fitness tracking with heart rate, GPS, and sleep monitoring",
    price: 199.99,
    images: [],
    category: "Wearables",
    type: "physical",
    inventory: 45,
    shippingOptions: [
      { id: "ship-1", name: "Standard Shipping", price: 5.99, estimatedDays: "5-7" },
      { id: "ship-2", name: "Express Shipping", price: 12.99, estimatedDays: "2-3" },
    ],
    createdAt: "2024-03-01",
  },
]

export const mockOrders: Order[] = [
  {
    id: "order-1",
    storeId: "store-1",
    customerId: "user-1",
    customerName: "John Doe",
    customerEmail: "john@example.com",
    items: [
      { productId: "prod-1", productName: "Wireless Bluetooth Earbuds", quantity: 1, price: 79.99, type: "physical" },
    ],
    total: 92.98,
    status: "delivered",
    shippingAddress: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA",
    },
    shippingOption: { id: "ship-2", name: "Express Shipping", price: 12.99, estimatedDays: "2-3" },
    createdAt: "2024-02-20",
    updatedAt: "2024-02-25",
  },
  {
    id: "order-2",
    storeId: "store-2",
    customerId: "user-1",
    customerName: "John Doe",
    customerEmail: "john@example.com",
    items: [
      { productId: "prod-3", productName: "UI Kit Pro - 500+ Components", quantity: 1, price: 149.99, type: "digital" },
    ],
    total: 149.99,
    status: "delivered",
    createdAt: "2024-03-01",
    updatedAt: "2024-03-01",
  },
  {
    id: "order-3",
    storeId: "store-1",
    customerId: "user-1",
    customerName: "John Doe",
    customerEmail: "john@example.com",
    items: [
      { productId: "prod-2", productName: "USB-C Hub 7-in-1", quantity: 2, price: 49.99, type: "physical" },
      { productId: "prod-6", productName: "Smart Watch Pro", quantity: 1, price: 199.99, type: "physical" },
    ],
    total: 312.96,
    status: "shipped",
    shippingAddress: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA",
    },
    shippingOption: { id: "ship-1", name: "Standard Shipping", price: 5.99, estimatedDays: "5-7" },
    createdAt: "2024-03-10",
    updatedAt: "2024-03-12",
  },
  {
    id: "order-4",
    storeId: "store-3",
    customerId: "user-2",
    customerName: "Jane Smith",
    customerEmail: "jane@example.com",
    items: [
      { productId: "prod-5", productName: "Handwoven Basket Set", quantity: 1, price: 65.00, type: "physical" },
    ],
    total: 80.99,
    status: "processing",
    shippingAddress: {
      street: "456 Oak Ave",
      city: "Los Angeles",
      state: "CA",
      zipCode: "90001",
      country: "USA",
    },
    shippingOption: { id: "ship-2", name: "Express Shipping", price: 15.99, estimatedDays: "3-5" },
    createdAt: "2024-03-15",
    updatedAt: "2024-03-15",
  },
]

// Helper functions to simulate database operations
export function getStoreBySlug(slug: string): Store | undefined {
  return mockStores.find((store) => store.slug === slug)
}

export function getStoreById(id: string): Store | undefined {
  return mockStores.find((store) => store.id === id)
}

export function getProductsByStoreId(storeId: string): Product[] {
  return mockProducts.filter((product) => product.storeId === storeId)
}

export function getProductById(id: string): Product | undefined {
  return mockProducts.find((product) => product.id === id)
}

export function getOrdersByStoreId(storeId: string): Order[] {
  return mockOrders.filter((order) => order.storeId === storeId)
}

export function getOrdersByCustomerId(customerId: string): Order[] {
  return mockOrders.filter((order) => order.customerId === customerId)
}

export function getOrderById(id: string): Order | undefined {
  return mockOrders.find((order) => order.id === id)
}

export function getAllStores(): Store[] {
  return mockStores
}

export function getAllProducts(): Product[] {
  return mockProducts
}

export function getAllOrders(): Order[] {
  return mockOrders
}

export function getAllUsers(): User[] {
  return mockUsers
}

// Stats helpers
export function getTotalRevenue(): number {
  return mockOrders
    .filter((order) => order.status !== "cancelled")
    .reduce((sum, order) => sum + order.total, 0)
}

export function getStoreRevenue(storeId: string): number {
  return mockOrders
    .filter((order) => order.storeId === storeId && order.status !== "cancelled")
    .reduce((sum, order) => sum + order.total, 0)
}
