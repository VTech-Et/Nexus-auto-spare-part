import React, { useState } from 'react'
 
import ProductSection from '@/components/features/ProductSection'
import { Hero } from '@/components/hero'
import styles from './Home.module.css'

const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('')

  return (
    <main className={styles.main}>
      <Hero
        title={"Welcome to\nNexus Auto Spare Parts."}
        subtitle={
          'Where Every Turn Leads to Reliability and Precision. Find Your Perfect Fit Today.'
        }
        primaryCta={{ label: 'Shop Now', to: '/products' }}
        imageSrc={'/images/hero/hro%20main.png'}
      />

      <section className={styles.searchSection}>
        <div className={styles.searchContainer}>
          <div className={styles.categories}>
            <p>All Categories</p>
            <span>&gt;</span>
            <ul className={styles.categoryLists}>
              <li>Parts</li>
              <li>Parts</li>
              <li>Parts</li>
              <li>Parts</li>
              <li>Parts</li>
            </ul>
          </div>
          <div className={styles.searchBar}>
            <input
              type="text"
              placeholder="Search products..."
              className={styles.search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="button">Search</button>
          </div>
        </div>
      </section>

      <section className={styles.discountSection}>
        <div>
          <span className={styles.disPrev}>&lt;</span>
          <span className={styles.disNext}>&gt;</span>
          <div className={styles.slide}>
            <div className={styles.discountCollection}>
              <div className={`${styles.discounts} ${styles.discount1}`}>
                <div className={styles.discountDescriptions}>
                  <h1>Up to 30% off</h1>
                  <p>Windscreen Wipers</p>
                </div>
              </div>
              <div className={`${styles.discounts} ${styles.discount2}`}>
                <div className={styles.discountDescriptions}>
                  <h1>Up to 30% off Car Essentials</h1>
                  <p>Brake, Oils & More!</p>
                </div>
              </div>
              <div className={`${styles.discounts} ${styles.discount3}`}>
                <div className={styles.discountDescriptions}>
                  <h1>Shop Safely!</h1>
                  <p>We verify the conformity of the ordered goods upon request.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductSection limit={8} />
    </main>
  )
}

export default Home

