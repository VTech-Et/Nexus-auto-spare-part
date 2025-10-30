// API Configuration
export const API_BASE_URL = '/api'
export const API_ENDPOINTS = {
  CUSTOMER_LOGIN: '/account.php',
  CUSTOMER_SIGNUP: '/account.php',
  SELLER_LOGIN: '/account.php',
  SELLER_REGISTER: '/account.php',
  PRODUCTS: '/products.php',
  PRODUCT_BY_ID: '/products.php',
  SELLER_PARTS: '/sellerParts.php',
  ADD_PART: '/addPart.php',
  DELETE_PART: '/parts.php',
} as const

// Routes
export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (id: string | number) => `/products/${id}`,
  PROFILE: '/profile',
  SELLER_PROFILE: '/seller/profile',
  COMPANY_LOGIN: '/company/login',
  COMPANY_REGISTER: '/company/register',
} as const

// Product Categories
export const CATEGORIES = [
  'Mechanical Parts',
  'Oils and Fluids',
  'Accessories and Equipments',
  'Tools',
  'Car Detailing',
] as const

// Local Storage Keys
export const STORAGE_KEYS = {
  CUSTOMER: 'customer',
  SELLER: 'seller',
  CART: 'cart',
} as const

// Query Keys for React Query
export const QUERY_KEYS = {
  PRODUCTS: 'products',
  PRODUCT: 'product',
  SELLER_PARTS: 'sellerParts',
  CART: 'cart',
} as const

