import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import WhatsAppFloat from '../components/common/WhatsAppFloat'
import CookieConsent from '../components/common/CookieConsent'

function Layout({ children }) {
  const { pathname, search } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, search])

  return (
    <div className="app-shell">
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
      <WhatsAppFloat />
      <CookieConsent />
    </div>
  )
}

export default Layout
