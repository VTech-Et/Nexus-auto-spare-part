import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { sellerAPI } from '@/services/api'
import { getErrorMessage } from '@/lib/utils/error-handler'
import { sellerRegisterSchema, type SellerRegisterFormData } from '@/lib/validations'
import styles from './CompanyRegister.module.css'

const CompanyRegister: React.FC = () => {
  const navigate = useNavigate()
  const { loginSeller } = useAuth()

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors },
  } = useForm<SellerRegisterFormData>({
    resolver: zodResolver(sellerRegisterSchema),
    mode: 'onBlur',
  })

  const licenceFile = watch('licenceFile')

  const registerMutation = useMutation({
    mutationFn: ({ name, email, password, licenceFile }: SellerRegisterFormData) =>
      sellerAPI.register(name, email, password, licenceFile!),
    onSuccess: (seller) => {
      loginSeller(seller)
      navigate('/seller/profile')
    },
    onError: (error) => {
      setError('root', { message: getErrorMessage(error) })
    },
  })

  const onSubmit = (data: SellerRegisterFormData) => {
    if (!data.licenceFile) {
      setError('licenceFile', { message: 'Please upload a licence file' })
      return
    }
    registerMutation.mutate(data)
  }

  return (
    <div className={styles.container}>
      <h1>Seller Registration</h1>
      {errors.root && <div className={styles.error}>{errors.root.message}</div>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.field}>
          <label htmlFor="name">Company Name</label>
          <input
            id="name"
            type="text"
            {...register('name')}
          />
          {errors.name && <span className={styles.fieldError}>{errors.name.message}</span>}
        </div>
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
        <div className={styles.field}>
          <label htmlFor="licenceFile">Business Licence</label>
          <input
            id="licenceFile"
            type="file"
            accept="image/*,.pdf"
            {...register('licenceFile', {
              onChange: (e) => {
                const file = e.target.files?.[0]
                if (file) {
                  // Validate file here if needed
                }
              },
            })}
          />
          {errors.licenceFile && (
            <span className={styles.fieldError}>{errors.licenceFile.message}</span>
          )}
          {licenceFile && (
            <p className={styles.fileInfo}>Selected: {licenceFile.name}</p>
          )}
        </div>
        <button type="submit" disabled={registerMutation.isPending}>
          {registerMutation.isPending ? 'Registering...' : 'REGISTER'}
        </button>
      </form>
      <p>
        Already have an account? <Link to="/company/login">Login here</Link>
      </p>
    </div>
  )
}

export default CompanyRegister



