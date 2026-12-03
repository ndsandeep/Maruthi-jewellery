import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import UserLayout from './user/layouts/UserLayout'
import Home from './user/pages/Home'
import OurStory from './user/pages/OurStory'
import Jewellery from './user/pages/Jewellery'
import ProductDetail from './user/pages/ProductDetail'
import Reviews from './user/pages/Reviews'
import Contact from './user/pages/Contact'
import AdminApp from './admin/AdminApp'
import SiteContentProvider from './shared/services/SiteContentProvider'

function AppRoutes() {
  const location = useLocation()
  const isAdminRoute =
    location.pathname.startsWith('/admin') ||
    location.pathname.startsWith('/marutijewellery/admin')

  if (isAdminRoute) {
    return (
      <Routes location={location} key={location.pathname}>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/marutijewellery/admin/*" element={<AdminApp />} />
      </Routes>
    )
  }

  return (
    <UserLayout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/jewellery" element={<Jewellery />} />
          <Route path="/jewellery/:id" element={<ProductDetail />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </AnimatePresence>
    </UserLayout>
  )
}

function App() {
  return (
    <SiteContentProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </SiteContentProvider>
  )
}

export default App
