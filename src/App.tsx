import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '@/pages/Home'
import AdminLogin from '@/admin/AdminLogin'
import AdminLayout from '@/admin/AdminLayout'
import AdminDashboard from '@/admin/AdminDashboard'
import AdminMenu from '@/admin/AdminMenu'
import AdminOffers from '@/admin/AdminOffers'
import AdminGallery from '@/admin/AdminGallery'
import AdminContent from '@/admin/AdminContent'
import AdminSettings from '@/admin/AdminSettings'
import AdminReservations from '@/admin/AdminReservations'
import RequireAuth from '@/admin/RequireAuth'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public site */}
        <Route path="/" element={<Home />} />

        {/* Admin: owner-only, protected by RequireAuth + Supabase RLS */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/menu" element={<AdminMenu />} />
          <Route path="/admin/offers" element={<AdminOffers />} />
          <Route path="/admin/gallery" element={<AdminGallery />} />
          <Route path="/admin/content" element={<AdminContent />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/admin/reservations" element={<AdminReservations />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
