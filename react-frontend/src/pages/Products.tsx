import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProducts } from '@/hooks/useProducts'
import ProductSection from '@/components/features/ProductSection'
import { CATEGORIES } from '@/lib/constants'
import styles from './Products.module.css'

const Products: React.FC = () => {
  const [searchParams] = useSearchParams()
  const category = searchParams.get('category') || undefined
  const [searchQuery, setSearchQuery] = useState<string>('')

  return (
    <main className={styles.main}>
      <section className={styles.searchSection}>
        <div className={styles.partStatus}>
          <h1>Products</h1>
        </div>
        <div className={styles.searchBar}>
          <input
            type="text"
            placeholder="Search"
            className={styles.search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="button">Search</button>
          <ul className={styles.allParts}>
            {/* Search suggestions */}
          </ul>
        </div>
      </section>

      <section className={styles.productSection}>
        <div className={styles.categoryList}>
          <h2>Categories</h2>
          <ul className={styles.categoryLists}>
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <a href={`/products?category=${encodeURIComponent(cat)}`}>{cat}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.productHome}>
          <ProductSection limit={null} category={category} />
        </div>
      </section>
    </main>
  )
}

export default Products



