import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { ReactNode } from 'react'

interface ProtectedRouteProps {
  children: ReactNode
  requireCustomer?: boolean
  requireSeller?: boolean
  redirectTo?: string
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireCustomer = false,
  requireSeller = false,
  redirectTo = '/',
}) => {
  const { isCustomerAuthenticated, isSellerAuthenticated } = useAuth()
  const location = useLocation()

  if (requireCustomer && !isCustomerAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />
  }

  if (requireSeller && !isSellerAuthenticated) {
    return <Navigate to="/company/login" state={{ from: location }} replace />
  }

  return <>{children}</>
}

