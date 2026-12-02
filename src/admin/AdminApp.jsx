import { Routes, Route } from 'react-router-dom'
import Admin from './pages/Admin'

function AdminApp() {
  return (
    <Routes>
      <Route index element={<Admin />} />
      <Route path="*" element={<Admin />} />
    </Routes>
  )
}

export default AdminApp
