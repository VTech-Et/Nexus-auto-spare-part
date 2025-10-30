import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import styles from './Footer.module.css'

const Footer: React.FC = () => {
  const { isSellerAuthenticated } = useAuth()

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerInfo}>
          <h3>Information</h3>
          <ul className={styles.infos}>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#delivery">Delivery</a></li>
            <li><a href="#checkout">Checkout</a></li>
            <li><a href="#about">About Us</a></li>
          </ul>
        </div>
        <div className={styles.footerCat}>
          <h3>Categories</h3>
          <ul className={styles.infos}>
            <li><a href="/products?category=Car Parts">Car Parts</a></li>
            <li><a href="/products?category=Oils and Fluids">Oils and Fluids</a></li>
            <li><a href="/products?category=Accessories and Equipments">Accessories and Equipments</a></li>
            <li><a href="/products?category=Tools">Tools</a></li>
            <li><a href="/products?category=Car Detailing">Car Detailing</a></li>
          </ul>
        </div>
        <div className={styles.footerAbout}>
          <h3>About Us</h3>
          <div className={styles.infos}>
            <Link
              to={isSellerAuthenticated ? '/seller/profile' : '/company/login'}
              className={styles.sellLink}
            >
              Want to Sell??
            </Link>
            <p>Passionate about cars.</p>
            <p>Committed quality.</p>
            <p>Your trusted source for premium auto parts.</p>
          </div>
        </div>
        <div className={styles.footerContact}>
          <h3>Contacts</h3>
          <div className={styles.infos}>
            <p>
              Locate in Addis Ababa, <br />
              Ethiopia we are here to assist you.
            </p>
            <p>
              Reach out to us to <strong>Nexusmotive@gmail.com.</strong>
            </p>
            <p>For all your needs!!</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
