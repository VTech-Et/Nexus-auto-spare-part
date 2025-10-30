import React, { createContext, useState, useContext, useEffect, useCallback, ReactNode } from 'react'
import { Customer, Seller, CartItem } from '@/lib/types'
import { storage } from '@/lib/utils/storage'

interface AuthContextType {
  customer: Customer | null
  seller: Seller | null
  cart: CartItem[]
  loading: boolean
  loginCustomer: (customerData: Customer) => void
  loginSeller: (sellerData: Seller) => void
  logoutCustomer: () => void
  logoutSeller: () => void
  addToCart: (item: CartItem) => void
  removeFromCart: (itemId: number) => void
  updateCartItemQuantity: (itemId: number, quantity: number) => void
  clearCart: () => void
  isCustomerAuthenticated: boolean
  isSellerAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [seller, setSeller] = useState<Seller | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    // Load initial state from localStorage
    const savedCustomer = storage.getCustomer()
    const savedSeller = storage.getSeller()
    const savedCart = storage.getCart()

    if (savedCustomer) setCustomer(savedCustomer)
    if (savedSeller) setSeller(savedSeller)
    if (savedCart.length > 0) setCart(savedCart)
    
    setLoading(false)
  }, [])

  const loginCustomer = useCallback((customerData: Customer): void => {
    setCustomer(customerData)
    storage.setCustomer(customerData)
  }, [])

  const loginSeller = useCallback((sellerData: Seller): void => {
    setSeller(sellerData)
    storage.setSeller(sellerData)
  }, [])

  const logoutCustomer = useCallback((): void => {
    setCustomer(null)
    setCart([])
    storage.setCustomer(null)
    storage.setCart([])
  }, [])

  const logoutSeller = useCallback((): void => {
    setSeller(null)
    storage.setSeller(null)
  }, [])

  const addToCart = useCallback((item: CartItem): void => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.P_Id === item.P_Id)
      
      if (existingItem) {
        // Update quantity if item already exists
        const updatedCart = prevCart.map((cartItem) =>
          cartItem.P_Id === item.P_Id
            ? { ...cartItem, quantity: cartItem.quantity + (item.quantity || 1) }
            : cartItem
        )
        storage.setCart(updatedCart)
        return updatedCart
      } else {
        // Add new item
        const newCart = [...prevCart, { ...item, quantity: item.quantity || 1 }]
        storage.setCart(newCart)
        return newCart
      }
    })
  }, [])

  const removeFromCart = useCallback((itemId: number): void => {
    setCart((prevCart) => {
      const newCart = prevCart.filter((item) => item.P_Id !== itemId)
      storage.setCart(newCart)
      return newCart
    })
  }, [])

  const updateCartItemQuantity = useCallback((itemId: number, quantity: number): void => {
    if (quantity <= 0) {
      removeFromCart(itemId)
      return
    }

    setCart((prevCart) => {
      const newCart = prevCart.map((item) =>
        item.P_Id === itemId ? { ...item, quantity } : item
      )
      storage.setCart(newCart)
      return newCart
    })
  }, [removeFromCart])

  const clearCart = useCallback((): void => {
    setCart([])
    storage.setCart([])
  }, [])

  const value: AuthContextType = {
    customer,
    seller,
    cart,
    loading,
    loginCustomer,
    loginSeller,
    logoutCustomer,
    logoutSeller,
    addToCart,
    removeFromCart,
    updateCartItemQuantity,
    clearCart,
    isCustomerAuthenticated: !!customer,
    isSellerAuthenticated: !!seller,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

