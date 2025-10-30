import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useProducts } from '@/hooks/useProducts'
import { Product } from '@/lib/types'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import styles from './ProductSection.module.css'

interface ProductSectionProps {
  limit?: number | null
  category?: string
}

const ProductSection: React.FC<ProductSectionProps> = ({ limit = 8, category }) => {
  const { data: products, isLoading, error } = useProducts(category)
  const { isCustomerAuthenticated, addToCart } = useAuth()
  const navigate = useNavigate()

  const handleAddToCart = (product: Product): void => {
    if (!isCustomerAuthenticated) {
      alert('Please login to add items to cart')
      return
    }
    addToCart({ ...product, quantity: 1 })
  }

  const displayedProducts = limit && products ? products.slice(0, limit) : products || []

  if (isLoading) {
    return <LoadingSpinner />
  }

  // If API failed, use mock data silently: hook already returned error, but
  // our API layer falls back, so here we only show a friendly message if still empty

  return (
    <section className={styles.productSection}>
      <div className={styles.productHome}>
        {displayedProducts.length === 0 ? (
          <div className={styles.noProducts}>
            <p>No products available at the moment.</p>
          </div>
        ) : (
          displayedProducts.map((product) => (
            <div key={product.P_Id} className={styles.products}>
              <div className={styles.productContent}>
                <div className={styles.productImg}>
                  {product.P_Image && (
                    <img
                      src={product.P_Image.startsWith('/images') || product.P_Image.startsWith('http') ? product.P_Image : `/PHP/${product.P_Image}`}
                      alt={product.P_Name}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
                <div className={styles.productDescription}>
                  <h5>${product.P_Price}</h5>
                  <h1>{product.P_Name}</h1>
                  <p>{product.P_Des || 'No description available'}</p>
                </div>
                <div className={styles.buttons}>
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    className={styles.addToCart}
                  >
                    Add To Cart
                  </button>
                  <a
                    href={`/products/${product.P_Id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      navigate(`/products/${product.P_Id}`)
                    }}
                  >
                    Detail
                  </a>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      {!limit && products && products.length > 0 && (
        <div className={styles.pagination}>
          <ul>
            <li>&lt;</li>
            <li className={styles.active}>1</li>
            <li>2</li>
            <li>3</li>
            <li>4</li>
            <li>5</li>
            <li>&gt;</li>
          </ul>
        </div>
      )}
    </section>
  )
}

export default ProductSection


