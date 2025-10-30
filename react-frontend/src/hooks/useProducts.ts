import { useQuery, UseQueryResult } from '@tanstack/react-query'
import { productsAPI } from '@/services/api'
import { Product } from '@/lib/types'
import { QUERY_KEYS } from '@/lib/constants'

export const useProducts = (category?: string): UseQueryResult<Product[], Error> => {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, category],
    queryFn: () => category ? productsAPI.getByCategory(category) : productsAPI.getAll(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  })
}

export const useProduct = (id: number): UseQueryResult<Product, Error> => {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCT, id],
    queryFn: () => productsAPI.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  })
}
