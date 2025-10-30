import axios, { AxiosInstance, AxiosResponse } from 'axios'
import { API_BASE_URL, API_ENDPOINTS } from '@/lib/constants'
import { Customer, Seller, Product, AddPartFormData } from '@/lib/types'
import { handleApiError } from '@/lib/utils/error-handler'

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for adding auth tokens if needed
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const customer = JSON.parse(localStorage.getItem('nexus_customer') || 'null')
    if (customer?.token) {
      config.headers.Authorization = `Bearer ${customer.token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError = handleApiError(error)
    // You can add global error handling here (e.g., toast notifications)
    return Promise.reject(apiError)
  }
)

// Customer authentication API
export const customerAPI = {
  login: async (email: string, password: string): Promise<Customer> => {
    const formData = new FormData()
    formData.append('email', email)
    formData.append('password', password)
    formData.append('login', 'LOG IN')

    const response: AxiosResponse<Customer> = await apiClient.post(
      API_ENDPOINTS.CUSTOMER_LOGIN,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    )
    return response.data
  },

  signup: async (name: string, email: string, password: string): Promise<Customer> => {
    const formData = new FormData()
    formData.append('name', name)
    formData.append('email', email)
    formData.append('password', password)
    formData.append('signup', 'SIGN UP')

    const response: AxiosResponse<Customer> = await apiClient.post(
      API_ENDPOINTS.CUSTOMER_SIGNUP,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    )
    return response.data
  },
}

// Seller authentication API
export const sellerAPI = {
  login: async (email: string, password: string): Promise<Seller> => {
    const formData = new FormData()
    formData.append('email', email)
    formData.append('password', password)
    formData.append('seller', 'LOG IN')

    const response: AxiosResponse<Seller> = await apiClient.post(
      API_ENDPOINTS.SELLER_LOGIN,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    )
    return response.data
  },

  register: async (
    name: string,
    email: string,
    password: string,
    licenceFile: File
  ): Promise<Seller> => {
    const formData = new FormData()
    formData.append('name', name)
    formData.append('email', email)
    formData.append('password', password)
    formData.append('file', licenceFile)
    formData.append('register', 'REGISTER')

    const response: AxiosResponse<Seller> = await apiClient.post(
      API_ENDPOINTS.SELLER_REGISTER,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    )
    return response.data
  },
}

// Products API
export const productsAPI = {
  getAll: async (): Promise<Product[]> => {
    try {
      const response: AxiosResponse<Product[]> = await apiClient.get(API_ENDPOINTS.PRODUCTS)
      return response.data
    } catch (e) {
      // Fallback to mock data when backend is unavailable
      const { getMockProducts } = await import('@/lib/utils/mock')
      return getMockProducts()
    }
  },

  getById: async (id: number): Promise<Product> => {
    const response: AxiosResponse<Product> = await apiClient.get(
      `${API_ENDPOINTS.PRODUCT_BY_ID}?id=${id}`
    )
    return response.data
  },

  getByCategory: async (category: string): Promise<Product[]> => {
    try {
      const response: AxiosResponse<Product[]> = await apiClient.get(
        `${API_ENDPOINTS.PRODUCTS}?category=${category}`
      )
      return response.data
    } catch (e) {
      const { getMockProducts } = await import('@/lib/utils/mock')
      return getMockProducts().filter((p) => p.Catagory === category)
    }
  },
}

// Parts API (for sellers)
export const partsAPI = {
  add: async (partData: AddPartFormData, sellerId: number): Promise<Product> => {
    const formData = new FormData()
    
    Object.entries(partData).forEach(([key, value]) => {
      if (key === 'pimage' && value instanceof File) {
        formData.append(key, value)
      } else if (value !== null) {
        formData.append(key, String(value))
      }
    })

    const response: AxiosResponse<Product> = await apiClient.post(
      API_ENDPOINTS.ADD_PART,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    )
    return response.data
  },

  getBySeller: async (sellerId: number): Promise<Product[]> => {
    const response: AxiosResponse<Product[]> = await apiClient.get(
      `${API_ENDPOINTS.SELLER_PARTS}?sellerId=${sellerId}`
    )
    return response.data
  },

  delete: async (partId: number): Promise<void> => {
    await apiClient.delete(`${API_ENDPOINTS.DELETE_PART}?id=${partId}`)
  },
}

export default apiClient

