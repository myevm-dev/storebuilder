"use client"

import React, { createContext, useContext, useState, useCallback } from "react"
import { getProductById, type Product, type ShippingOption } from "./store"

interface CartItem {
  product: Product
  quantity: number
  selectedShipping?: ShippingOption
}

interface CartContextType {
  items: CartItem[]
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  updateShipping: (productId: string, shipping: ShippingOption) => void
  clearCart: () => void
  getCartTotal: () => number
  getShippingTotal: () => number
  getItemCount: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addToCart = useCallback((product: Product, quantity: number = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      const defaultShipping = product.type === "physical" ? product.shippingOptions?.[0] : undefined
      return [...prev, { product, quantity, selectedShipping: defaultShipping }]
    })
  }, [])

  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId))
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    )
  }, [removeFromCart])

  const updateShipping = useCallback((productId: string, shipping: ShippingOption) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, selectedShipping: shipping } : item
      )
    )
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const getCartTotal = useCallback(() => {
    return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  }, [items])

  const getShippingTotal = useCallback(() => {
    return items.reduce((sum, item) => sum + (item.selectedShipping?.price || 0), 0)
  }, [items])

  const getItemCount = useCallback(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0)
  }, [items])

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        updateShipping,
        clearCart,
        getCartTotal,
        getShippingTotal,
        getItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
