import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { sellerAPI } from '@/services/api'
import { getErrorMessage } from '@/lib/utils/error-handler'
import { loginSchema, type LoginFormData } from '@/lib/validations'
import styles from './CompanyLogin.module.css'

const CompanyLogin: React.FC = () => {
  const navigate = useNavigate()
  const { loginSeller } = useAuth()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
  })

  const loginMutation = useMutation({
    mutationFn: ({ email, password }: LoginFormData) => sellerAPI.login(email, password),
    onSuccess: (seller) => {
      loginSeller(seller)
      navigate('/seller/profile')
    },
    onError: (error) => {
      setError('root', { message: getErrorMessage(error) })
    },
  })

  const onSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data)
  }

  return (
    <div className={styles.container}>
      <h1>Seller Login</h1>
      {errors.root && <div className={styles.error}>{errors.root.message}</div>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            {...register('email')}
          />
          {errors.email && <span className={styles.fieldError}>{errors.email.message}</span>}
        </div>
        <div className={styles.field}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            {...register('password')}
          />
          {errors.password && (
            <span className={styles.fieldError}>{errors.password.message}</span>
          )}
        </div>
        <button type="submit" disabled={loginMutation.isPending}>
          {loginMutation.isPending ? 'Logging in...' : 'LOG IN'}
        </button>
      </form>
      <p>
        Don't have an account? <Link to="/company/register">Register here</Link>
      </p>
    </div>
  )
}

export default CompanyLogin



