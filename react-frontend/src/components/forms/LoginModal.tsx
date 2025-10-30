import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useAuth } from '@/context/AuthContext'
import { customerAPI } from '@/services/api'
import { getErrorMessage } from '@/lib/utils/error-handler'
import { loginSchema, signupSchema, type LoginFormData, type SignupFormData } from '@/lib/validations'
import styles from './LoginModal.module.css'

interface LoginModalProps {
  onClose: () => void
}

const LoginModal: React.FC<LoginModalProps> = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState<boolean>(true)
  const { loginCustomer } = useAuth()

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
  })

  const signupForm = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    mode: 'onBlur',
  })

  const loginMutation = useMutation({
    mutationFn: ({ email, password }: LoginFormData) => customerAPI.login(email, password),
    onSuccess: (customer) => {
      loginCustomer(customer)
      onClose()
    },
    onError: (error) => {
      loginForm.setError('root', { message: getErrorMessage(error) })
    },
  })

  const signupMutation = useMutation({
    mutationFn: ({ name, email, password }: SignupFormData) =>
      customerAPI.signup(name, email, password),
    onSuccess: (customer) => {
      loginCustomer(customer)
      onClose()
    },
    onError: (error) => {
      signupForm.setError('root', { message: getErrorMessage(error) })
    },
  })

  const onLoginSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data)
  }

  const onSignupSubmit = (data: SignupFormData) => {
    signupMutation.mutate(data)
  }

  return (
    <div className={styles.registerBg}>
      <button className={styles.closeButton} onClick={onClose} aria-label="Close modal">
        <img src="/images/Cancel.png" alt="Close" />
      </button>
      <div className={styles.page}>
        {/* Signup Form */}
        <div className={`${styles.signupPage} ${!isLogin ? styles.active : ''}`}>
          <h1>Create Account</h1>
          {signupForm.formState.errors.root && (
            <div className={styles.error}>{signupForm.formState.errors.root.message}</div>
          )}
          <form onSubmit={signupForm.handleSubmit(onSignupSubmit)}>
            <div className={styles.field}>
              <label htmlFor="signup-name">Name</label>
              <input
                id="signup-name"
                type="text"
                {...signupForm.register('name')}
              />
              {signupForm.formState.errors.name && (
                <span className={styles.fieldError}>{signupForm.formState.errors.name.message}</span>
              )}
            </div>
            <div className={styles.field}>
              <label htmlFor="signup-email">E-Mail</label>
              <input
                id="signup-email"
                type="email"
                {...signupForm.register('email')}
              />
              {signupForm.formState.errors.email && (
                <span className={styles.fieldError}>{signupForm.formState.errors.email.message}</span>
              )}
            </div>
            <div className={styles.field}>
              <label htmlFor="signup-password">Password</label>
              <input
                id="signup-password"
                type="password"
                {...signupForm.register('password')}
              />
              {signupForm.formState.errors.password && (
                <span className={styles.fieldError}>
                  {signupForm.formState.errors.password.message}
                </span>
              )}
            </div>
            <button type="submit" disabled={signupMutation.isPending}>
              {signupMutation.isPending ? 'SIGNING UP...' : 'SIGN UP'}
            </button>
          </form>
          <div className={styles.medias}>
            <img src="/images/Facebook.png" alt="Facebook" />
            <img src="/images/LinkedIn.png" alt="LinkedIn" />
            <img src="/images/Google.png" alt="Google" />
          </div>
          <p>
            Already a user?{' '}
            <button
              type="button"
              className={styles.switchButton}
              onClick={() => setIsLogin(true)}
            >
              Log in
            </button>
          </p>
        </div>

        {/* Login Form */}
        <div className={`${styles.loginPage} ${isLogin ? styles.active : ''}`}>
          <h1>Sign In</h1>
          {loginForm.formState.errors.root && (
            <div className={styles.error}>{loginForm.formState.errors.root.message}</div>
          )}
          <form onSubmit={loginForm.handleSubmit(onLoginSubmit)}>
            <div className={styles.field}>
              <label htmlFor="login-email">User Name</label>
              <input
                id="login-email"
                type="email"
                {...loginForm.register('email')}
              />
              {loginForm.formState.errors.email && (
                <span className={styles.fieldError}>{loginForm.formState.errors.email.message}</span>
              )}
            </div>
            <div className={styles.field}>
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                {...loginForm.register('password')}
              />
              {loginForm.formState.errors.password && (
                <span className={styles.fieldError}>
                  {loginForm.formState.errors.password.message}
                </span>
              )}
            </div>
            <button type="submit" disabled={loginMutation.isPending}>
              {loginMutation.isPending ? 'LOGGING IN...' : 'LOG IN'}
            </button>
          </form>
          <div className={styles.medias}>
            <img src="/images/Facebook.png" alt="Facebook" />
            <img src="/images/LinkedIn.png" alt="LinkedIn" />
            <img src="/images/Google.png" alt="Google" />
          </div>
          <p>
            Don't have an account?{' '}
            <button
              type="button"
              className={styles.switchButton}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginModal

