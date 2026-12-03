import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import WhatsAppFloat from '../components/common/WhatsAppFloat'
import CookieConsent from '../components/common/CookieConsent'
import OfferPopup from '../components/common/OfferPopup'
import { useSiteContent, useSiteContentSyncError } from '../../shared/services/useSiteContent'

function Layout({ children }) {
  const { pathname, search } = useLocation()
  const syncError = useSiteContentSyncError()
  const settings = useSiteContent('settings')

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, search])

  return (
    <div className="app-shell">
      <Header />
      {syncError && (
        <div role="alert" className="site-content-sync-error">
          {syncError} Showing the last available content until the connection is restored.
        </div>
      )}
      {settings.showcaseMaintenanceMode && (
        <div role="status" className="site-maintenance-notice">
          Our online showcase is being updated. Please contact the showroom for current
          availability and product details.
        </div>
      )}
      <main id="main-content">{children}</main>
      <Footer />
      <WhatsAppFloat />
      <OfferPopup />
      <CookieConsent />
    </div>
  )
}

export default Layout
