import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import { ProtectedRoute } from './components/common/ProtectedRoute'
import { ErrorBoundary } from './components/common/ErrorBoundary'
import LoadingSpinner from './components/common/LoadingSpinner'
import './App.css'

// Lazy load pages for code splitting
const Home = lazy(() => import('./pages/Home'))
const Products = lazy(() => import('./pages/Products'))
const Profile = lazy(() => import('./pages/Profile'))
const ProfileSeller = lazy(() => import('./pages/ProfileSeller'))
const CompanyLogin = lazy(() => import('./pages/CompanyLogin'))
const CompanyRegister = lazy(() => import('./pages/CompanyRegister'))

function App() {
  return (
    <Router>
      <div className="App">
        <ErrorBoundary>
          <Header />
        </ErrorBoundary>
        <ErrorBoundary>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute requireCustomer>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/seller/profile"
                element={
                  <ProtectedRoute requireSeller>
                    <ProfileSeller />
                  </ProtectedRoute>
                }
              />
              <Route path="/company/login" element={<CompanyLogin />} />
              <Route path="/company/register" element={<CompanyRegister />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
        <ErrorBoundary>
          <Footer />
        </ErrorBoundary>
      </div>
    </Router>
  )
}

export default App

