import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import WhatsAppFloat from '../common/WhatsAppFloat'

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
    </div>
  )
}

export default Layout
