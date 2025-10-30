import { AxiosError } from 'axios'

export interface ApiError {
  message: string
  status?: number
  code?: string
}

export const handleApiError = (error: unknown): ApiError => {
  if (error instanceof AxiosError) {
    // Handle axios errors
    return {
      message: error.response?.data?.message || error.message || 'An error occurred',
      status: error.response?.status,
      code: error.code,
    }
  }

  if (error instanceof Error) {
    // Handle standard errors
    return {
      message: error.message || 'An unexpected error occurred',
    }
  }

  // Handle unknown errors
  return {
    message: 'An unexpected error occurred',
  }
}

export const getErrorMessage = (error: unknown): string => {
  return handleApiError(error).message
}



