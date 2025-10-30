import { Customer, Seller, CartItem } from '../types'

const STORAGE_PREFIX = 'nexus_'

export const storage = {
  // Customer
  getCustomer: (): Customer | null => {
    try {
      const item = localStorage.getItem(`${STORAGE_PREFIX}customer`)
      return item ? JSON.parse(item) : null
    } catch {
      return null
    }
  },

  setCustomer: (customer: Customer | null): void => {
    if (customer) {
      localStorage.setItem(`${STORAGE_PREFIX}customer`, JSON.stringify(customer))
    } else {
      localStorage.removeItem(`${STORAGE_PREFIX}customer`)
    }
  },

  // Seller
  getSeller: (): Seller | null => {
    try {
      const item = localStorage.getItem(`${STORAGE_PREFIX}seller`)
      return item ? JSON.parse(item) : null
    } catch {
      return null
    }
  },

  setSeller: (seller: Seller | null): void => {
    if (seller) {
      localStorage.setItem(`${STORAGE_PREFIX}seller`, JSON.stringify(seller))
    } else {
      localStorage.removeItem(`${STORAGE_PREFIX}seller`)
    }
  },

  // Cart
  getCart: (): CartItem[] => {
    try {
      const item = localStorage.getItem(`${STORAGE_PREFIX}cart`)
      return item ? JSON.parse(item) : []
    } catch {
      return []
    }
  },

  setCart: (cart: CartItem[]): void => {
    localStorage.setItem(`${STORAGE_PREFIX}cart`, JSON.stringify(cart))
  },

  // Clear all
  clearAll: (): void => {
    localStorage.removeItem(`${STORAGE_PREFIX}customer`)
    localStorage.removeItem(`${STORAGE_PREFIX}seller`)
    localStorage.removeItem(`${STORAGE_PREFIX}cart`)
  },
}



