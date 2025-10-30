import React, { useState, useRef, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import LoginModal from '@/components/forms/LoginModal'
import styles from './Header.module.css'

const Header: React.FC = () => {
  const { customer, isCustomerAuthenticated, cart, logoutCustomer } = useAuth()
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false)
  const [showProfileMenu, setShowProfileMenu] = useState<boolean>(false)
  const [showMobileMenu, setShowMobileMenu] = useState<boolean>(false)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const location = useLocation()
  const navigate = useNavigate()
  const profileMenuRef = useRef<HTMLDivElement>(null)

  const handleLoginClick = (): void => {
    setShowLoginModal(true)
  }

  const handleCloseModal = (): void => {
    setShowLoginModal(false)
  }

  const isActive = (path: string): boolean => {
    return location.pathname === path
  }

  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const cartItemCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0)

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false)
      }
    }

    if (showProfileMenu) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showProfileMenu])

  const handleLogout = (): void => {
    logoutCustomer()
    setShowProfileMenu(false)
    navigate('/')
  }

  return (
    <>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <Link to="/" className={styles.logo} aria-label="Nexus Auto Spare Parts Home"></Link>
          
          {/* Desktop Navigation */}
          <ul className={`${styles.tabs} ${showMobileMenu ? styles.open : ''}`}>
            <li className={isActive('/') ? styles.active : ''}>
              <Link
                to="/"
                aria-current={isActive('/') ? 'page' : undefined}
                onClick={() => setShowMobileMenu(false)}
              >
                Home
              </Link>
            </li>
            <li className={isActive('/products') ? styles.active : ''}>
              <Link
                to="/products"
                aria-current={isActive('/products') ? 'page' : undefined}
                onClick={() => setShowMobileMenu(false)}
              >
                Products
              </Link>
            </li>
            <li>
              <a href="#about" onClick={() => setShowMobileMenu(false)}>About Us</a>
            </li>
            <li>
              <a href="#contact" onClick={() => setShowMobileMenu(false)}>Contact</a>
            </li>
          </ul>

          {/* Search Bar */}
          <form className={styles.searchForm} onSubmit={handleSearch} role="search">
            <div className={styles.searchWrapper}>
              <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <input
                type="search"
                placeholder="Search products..."
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search products"
              />
            </div>
          </form>

          {/* Right Section */}
          <div className={styles.right}>
            {/* Cart Icon */}
            {isCustomerAuthenticated && (
              <Link to="/cart" className={styles.cartIcon} aria-label={`Shopping Cart (${cartItemCount} items)`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.1 16.5H17M17 13V17C17 18.1 17.9 19 19 19C20.1 19 21 18.1 21 17V13M9 19.5C9.8 19.5 10.5 20.2 10.5 21S9.8 22.5 9 22.5 7.5 21.8 7.5 21 8.2 19.5 9 19.5ZM20 19.5C20.8 19.5 21.5 20.2 21.5 21S20.8 22.5 20 22.5 18.5 21.8 18.5 21 19.2 19.5 20 19.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {cartItemCount > 0 && (
                  <span className={styles.cartBadge}>{cartItemCount > 99 ? '99+' : cartItemCount}</span>
                )}
              </Link>
            )}

            {/* Account Section */}
            <div className={styles.account}>
              {!isCustomerAuthenticated ? (
                <>
                  <button className={styles.login} onClick={handleLoginClick} type="button">
                    Log In
                  </button>
                  <button className={styles.signup} onClick={handleLoginClick} type="button">
                    Sign Up
                  </button>
                </>
              ) : (
                <div className={styles.profileWrapper} ref={profileMenuRef}>
                  <button
                    className={styles.profileButton}
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    aria-label="Profile Menu"
                    type="button"
                  >
                    <div className={styles.profileIcon}>
                      {customer?.name ? customer.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                  </button>
                  {showProfileMenu && (
                    <div className={styles.profileMenu}>
                      <div className={styles.profileMenuHeader}>
                        <div className={styles.profileIcon}>
                          {customer?.name ? customer.name.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div>
                          <div className={styles.profileMenuName}>{customer?.name || 'User'}</div>
                          <div className={styles.profileMenuEmail}>{customer?.email || ''}</div>
                        </div>
                      </div>
                      <Link to="/profile" className={styles.profileMenuItem} onClick={() => setShowProfileMenu(false)}>
                        My Profile
                      </Link>
                      <Link to="/orders" className={styles.profileMenuItem} onClick={() => setShowProfileMenu(false)}>
                        My Orders
                      </Link>
                      <Link to="/cart" className={styles.profileMenuItem} onClick={() => setShowProfileMenu(false)}>
                        Shopping Cart ({cartItemCount})
                      </Link>
                      <div className={styles.profileMenuDivider}></div>
                      <button className={styles.profileMenuItem} onClick={handleLogout} type="button">
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className={styles.mobileMenuButton}
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              aria-label="Toggle menu"
              type="button"
            >
              <span className={showMobileMenu ? styles.open : ''}></span>
              <span className={showMobileMenu ? styles.open : ''}></span>
              <span className={showMobileMenu ? styles.open : ''}></span>
            </button>
          </div>
        </nav>
      </header>
      {showLoginModal && <LoginModal onClose={handleCloseModal} />}
    </>
  )
}

export default Header
