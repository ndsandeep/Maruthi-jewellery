import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import OurStory from './pages/OurStory'
import Jewellery from './pages/Jewellery'
import ProductDetail from './pages/ProductDetail'
import Reviews from './pages/Reviews'
import Contact from './pages/Contact'
import Admin from './pages/Admin'

function AppRoutes() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/marutijewellery/admin')

  if (isAdminRoute) {
    return (
      <Routes location={location} key={location.pathname}>
        <Route path="/marutijewellery/admin" element={<Admin />} />
        <Route path="/marutijewellery/admin/*" element={<Admin />} />
      </Routes>
    )
  }

  return (
    <Layout>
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
    </Layout>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
