import React, { useState } from 'react'
import { Product } from '@/lib/types'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import styles from './SellerPartsList.module.css'

interface SellerPartsListProps {
  parts: Product[]
  onDelete: (partId: number) => void
  loading: boolean
}

const SellerPartsList: React.FC<SellerPartsListProps> = ({ parts, onDelete, loading }) => {
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)

  if (loading) {
    return <LoadingSpinner />
  }

  return (
消灭 <div className={styles.partLists}>
      <h1>Parts</h1>
      <ul className={styles.parts}>
        {parts.length === 0 ? (
          <li className={styles.noParts}>NO INSERTED PART</li>
        ) : (
          parts.map((part) => (
            <li key={part.P_Id} className={styles.partItem}>
              <div
                className={styles.partImg}
                style={{
                  backgroundImage: part.P_Image
                    ? `url(/PHP/${part.P_Image})`
                    : 'none',
                }}
              ></div>
              <div className={styles.partDes}>
                <div className={styles.price}>${part.P_Price}</div>
                <div className={styles.name}>{part.P_Name}</div>
                <div className={styles.des}>{part.P_Des || 'No description'}</div>
              </div>
              <button
                type="button"
                className={styles.remove}
                onClick={() => {
                  if (
                    deleteConfirm === part.P_Id ||
                    window.confirm(`Are you sure you want to delete "${part.P_Name}"?`)
                  ) {
                    onDelete(part.P_Id)
                    setDeleteConfirm(null)
                  } else {
                    setDeleteConfirm(part.P_Id)
                  }
                }}
              >
                Remove
              </button>
            </li>
          ))
        )}
        {parts.length > 0 && (
          <div className={styles.submit}>
            <button
              type="button"
              onClick={() => {
                if (
                  window.confirm(
                    'Are you sure you want to delete all parts? This action cannot be undone.'
                  )
                ) {
                  parts.forEach((part) => onDelete(part.P_Id))
                }
              }}
            >
              Remove All
            </button>
          </div>
        )}
      </ul>
    </div>
  )
}

export default SellerPartsList

