import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Hero.module.css'
import { HeroArtwork } from './HeroArtwork'

type Cta = {
  label: string
  to: string
}

type HeroProps = {
  title: string
  subtitle: string
  primaryCta: Cta
  secondaryCta?: Cta
  imageSrc?: string
  imageAlt?: string
}

export const Hero: React.FC<HeroProps> = ({ title, subtitle, primaryCta, secondaryCta, imageSrc, imageAlt }) => {
  return (
    <header role="banner" className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.left}> 
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
          <div className={styles.actions}>
            <Link to={primaryCta.to} className={styles.primaryCta}>
              {primaryCta.label}
            </Link>
            {secondaryCta ? (
              <Link to={secondaryCta.to} className={styles.secondaryCta}>
                {secondaryCta.label}
              </Link>
            ) : null}
          </div>
        </div>
        <div className={styles.right} aria-hidden={imageSrc ? undefined : 'true'}>
          <HeroArtwork imageSrc={imageSrc} imageAlt={imageAlt} />
        </div>
      </div>
    </header>
  )
}

export default Hero


