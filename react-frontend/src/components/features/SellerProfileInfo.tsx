import React from 'react'
import { Seller } from '@/lib/types'
import styles from './SellerProfileInfo.module.css'

interface SellerProfileInfoProps {
  seller: Seller
}

const SellerProfileInfo: React.FC<SellerProfileInfoProps> = ({ seller }) => {
  return (
    <div className={styles.sellerProfileInfo}>
      <h2>Seller Profile</h2>
      <div className={styles.profileDetails}>
        <p><strong>Company Name:</strong> {seller.name}</p>
        <p><strong>Email:</strong> {seller.email}</p>
        {seller.phone && <p><strong>Phone:</strong> {seller.phone}</p>}
        {seller.city && <p><strong>City:</strong> {seller.city}</p>}
      </div>
    </div>
  )
}

export default SellerProfileInfo

