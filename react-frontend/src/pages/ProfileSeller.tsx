import React, { useState } from 'react'
import { Navigate, useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useSellerParts, useDeletePart } from '@/hooks/useSellerParts'
import AddPartForm from '@/components/forms/AddPartForm'
import SellerPartsList from '@/components/features/SellerPartsList'
import SellerProfileInfo from '@/components/features/SellerProfileInfo'
import styles from './ProfileSeller.module.css'

const ProfileSeller: React.FC = () => {
  const { seller, isSellerAuthenticated, logoutSeller } = useAuth()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<string>(searchParams.get('tab') || 'Profile')
  const [showLogoutModal, setShowLogoutModal] = useState<boolean>(false)

  const { data: parts = [], isLoading } = useSellerParts(seller?.id)
  const deletePartMutation = useDeletePart()

  if (!isSellerAuthenticated || !seller) {
    return <Navigate to="/company/login" replace />
  }

  const handleLogout = (): void => {
    logoutSeller()
    navigate('/')
  }

  const handleDeletePart = async (partId: number): Promise<void> => {
    if (window.confirm('Are you sure you want to delete this part?')) {
      deletePartMutation.mutate(
        { partId, sellerId: seller.id },
        {
          onError: () => {
            alert('Failed to delete part')
          },
        }
      )
    }
  }

  const handleTabChange = (tab: string): void => {
    setActiveTab(tab)
    navigate(`/seller/profile?tab=${tab}`)
  }

  return (
    <div className={styles.profileSellerContainer}>
      {showLogoutModal && (
        <div className={styles.blurBg}>
          <div className={styles.logoutPage}>
            <div>
              <h2>Are you sure you want to logout?</h2>
              <div className={styles.exit}>
                <button
                  type="button"
                  className={styles.cancel}
                  onClick={() => setShowLogoutModal(false)}
                >
                  Cancel
                </button>
                <button type="button" className={styles.logout} onClick={handleLogout}>
                  LOG OUT
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <aside className={styles.sideBar}>
        <Link to="/" className={styles.return}>
          <span></span>
          <p>Back</p>
        </Link>
        <div className={styles.logo}></div>
        <div className={styles.profileInfo}>
          <div className={styles.profilePic}>
            {seller?.name ? seller.name.charAt(0).toUpperCase() : 'S'}
          </div>
          <div className={styles.profileName}>
            <h1>{seller?.name || 'Seller'}</h1>
            <p className={styles.profileUsername}>{seller?.email || ''}</p>
          </div>
        </div>
        <div className={styles.choice}>
          <button
            type="button"
            className={`${styles.myProfile} ${activeTab === 'Profile' ? styles.active : ''}`}
            onClick={() => handleTabChange('Profile')}
          >
            Profile
          </button>
          <button
            type="button"
            className={`${styles.myParts} ${activeTab === 'Parts' ? styles.active : ''}`}
            onClick={() => handleTabChange('Parts')}
          >
            Parts
          </button>
          <button
            type="button"
            className={`${styles.addParts} ${activeTab === 'Add Part' ? styles.active : ''}`}
            onClick={() => handleTabChange('Add Part')}
          >
            Add Part
          </button>
        </div>
        <div className={styles.askLogout}>
          <button type="button" onClick={() => setShowLogoutModal(true)}>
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

        {activeTab === 'Profile' && <SellerProfileInfo seller={seller} />}
        {activeTab === 'Parts' && (
          <SellerPartsList parts={parts} onDelete={handleDeletePart} loading={isLoading} />
        )}
        {activeTab === 'Add Part' && <AddPartForm />}
      </main>
    </div>
  )
}

export default ProfileSeller


