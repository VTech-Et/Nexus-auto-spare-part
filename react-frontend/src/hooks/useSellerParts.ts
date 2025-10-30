import { useQuery, useMutation, useQueryClient, UseQueryResult, UseMutationResult } from '@tanstack/react-query'
import { partsAPI } from '@/services/api'
import { Product, AddPartFormData } from '@/lib/types'
import { QUERY_KEYS } from '@/lib/constants'

export const useSellerParts = (sellerId: number | undefined): UseQueryResult<Product[], Error> => {
  return useQuery({
    queryKey: [QUERY_KEYS.SELLER_PARTS, sellerId],
    queryFn: () => partsAPI.getBySeller(sellerId!),
    enabled: !!sellerId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  })
}

export const useAddPart = (): UseMutationResult<Product, Error, { data: AddPartFormData; sellerId: number }> => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ data, sellerId }) => partsAPI.add(data, sellerId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.SELLER_PARTS, variables.sellerId] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] })
    },
  })
}

export const useDeletePart = (): UseMutationResult<void, Error, { partId: number; sellerId: number }> => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ partId }) => partsAPI.delete(partId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.SELLER_PARTS, variables.sellerId] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] })
    },
  })
}



