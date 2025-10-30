import React, { useState } from 'react'
import styles from './Hero.module.css'

type Props = {
  imageSrc?: string
  imageAlt?: string
}

export const HeroArtwork: React.FC<Props> = ({ imageSrc, imageAlt }) => {
  if (imageSrc) {
    const [isVisible, setIsVisible] = useState(true)
    if (!isVisible) return null
    return (
      <div className={styles.artworkWrapper}>
        <div className={styles.photoWrapper}>
          <img
            className={styles.photo}
            src={imageSrc}
            alt={imageAlt ?? ''}
            aria-hidden={imageAlt ? undefined : 'true'}
            loading="eager"
            decoding="async"
            sizes="(min-width: 1024px) 560px, 88vw"
            onError={() => setIsVisible(false)}
          />
        </div>
      </div>
    )
  }

  return (
    <div className={styles.artworkWrapper}>
      {/* Subtle grid background */}
      <svg className={styles.grid} viewBox="0 0 120 120" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M 12 0 L 0 0 0 12" fill="none" stroke="rgba(16,24,40,.08)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Soft gradient blobs */}
      <svg className={styles.blobA} viewBox="0 0 600 600" aria-hidden="true">
        <defs>
          <linearGradient id="gradA" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity=".35" />
            <stop offset="100%" stopColor="#FF5A5A" stopOpacity=".2" />
          </linearGradient>
        </defs>
        <path d="M414 64c58 33 112 103 108 169-5 66-69 129-135 175-67 46-137 76-191 55-54-22-92-93-92-164s37-141 93-184c55-43 127-55 217-51z" fill="url(#gradA)" />
      </svg>
      <svg className={styles.blobB} viewBox="0 0 600 600" aria-hidden="true">
        <defs>
          <linearGradient id="gradB" x1="1" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#7F9CF5" stopOpacity=".22" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity=".18" />
          </linearGradient>
        </defs>
        <path d="M188 92c71-29 177-17 231 34 54 51 56 138 22 200-34 62-103 100-180 110-77 9-162-7-198-59-36-51-14-139 33-191 47-51 121-65 92-94z" fill="url(#gradB)" />
      </svg>
      <svg className={styles.engine} viewBox="0 0 512 512" aria-hidden="true">
          <path
            d="M64 320h64l32 32h128l32-32h64v-96h-64l-32-32H160l-32 32H64z"
            fill="none"
            stroke="rgba(16,24,40,.55)"
            strokeWidth="10"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
      </svg>
    </div>
  )
}

export default HeroArtwork


