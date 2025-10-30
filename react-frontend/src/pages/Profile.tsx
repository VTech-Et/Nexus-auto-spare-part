import React from 'react'
import { Navigate, Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import styles from './Profile.module.css'

const Profile: React.FC = () => {
  const { customer, isCustomerAuthenticated, logoutCustomer } = useAuth()

  if (!isCustomerAuthenticated) {
    return <Navigate to="/" replace />
  }

  return (
    <div className={styles.profileContainer}>
      <aside className={styles.sideBar}>
        <Link to="/" className={styles.return}>
          <span></span>
          <p>Back</p>
        </Link>
        <div className={styles.logo}></div>
        <div className={styles.profileInfo}>
          <div className={styles.profilePic}>
            {customer?.name ? customer.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className={styles.profileName}>
            <h1>{customer?.name || 'User'}</h1>
            <p className={styles.profileUsername}>{customer?.email || ''}</p>
          </div>
        </div>
        <div className={styles.choice}>
          <a href="#profile" className={`${styles.myProfile} ${styles.active}`}>
            Profile
          </a>
        </div>
        <div className={styles.askLogout}>
          <button onClick={logoutCustomer}>
            Log Out
            <img src="/images/Logout.png" alt="Logout" />
          </button>
        </div>
      </aside>
      <main className={styles.main}>
        <nav className={styles.header}>
          <ul>
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/products">PRODUCT</Link></li>
            <li><a href="#about">ABOUT US</a></li>
            <li><a href="#contact">CONTACT US</a></li>
          </ul>
        </nav>
        <div className={styles.profileContent}>
          <h2>Customer Profile</h2>
          <div className={styles.profileDetails}>
            <p><strong>Name:</strong> {customer?.name}</p>
            <p><strong>Email:</strong> {customer?.email}</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Profile



