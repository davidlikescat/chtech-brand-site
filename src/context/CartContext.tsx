'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'

export interface CartItem {
  product_no: number
  product_name: string
  price: string
  list_image: string
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void
  removeItem: (productNo: number) => void
  updateQuantity: (productNo: number, quantity: number) => void
  clearCart: () => void
  totalCount: number
  totalPrice: number
}

const CartContext = createContext<CartContextType | null>(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [loaded, setLoaded] = useState(false)

  // localStorage에서 복원
  useEffect(() => {
    const saved = localStorage.getItem('chtech-cart')
    if (saved) {
      try { setItems(JSON.parse(saved)) } catch { /* ignore */ }
    }
    setLoaded(true)
  }, [])

  // localStorage에 저장
  useEffect(() => {
    if (loaded) {
      localStorage.setItem('chtech-cart', JSON.stringify(items))
    }
  }, [items, loaded])

  const addItem = useCallback((item: Omit<CartItem, 'quantity'>, quantity = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i.product_no === item.product_no)
      if (existing) {
        return prev.map(i =>
          i.product_no === item.product_no
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      }
      return [...prev, { ...item, quantity }]
    })
  }, [])

  const removeItem = useCallback((productNo: number) => {
    setItems(prev => prev.filter(i => i.product_no !== productNo))
  }, [])

  const updateQuantity = useCallback((productNo: number, quantity: number) => {
    if (quantity < 1) return
    setItems(prev => prev.map(i =>
      i.product_no === productNo ? { ...i, quantity } : i
    ))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0)
  const totalPrice = items.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalCount, totalPrice }}>
      {children}
    </CartContext.Provider>
  )
}
