import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'

const NAV = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/menu', label: 'Menu' },
  { to: '/admin/offers', label: 'Offers' },
  { to: '/admin/gallery', label: 'Gallery' },
  { to: '/admin/content', label: 'Website Content' },
  { to: '/admin/settings', label: 'Business Information' },
  { to: '/admin/reservations', label: 'Reservations' },
]

export default function AdminLayout() {
  const navigate = useNavigate()

  async function handleLogout() {
    await supabase.auth.signOut()
    // Replace history so Back button can't reveal admin pages after logout.
    navigate('/admin', { replace: true })
  }

  return (
    <div className="min-h-screen bg-void-charcoal flex text-void-white">
      <aside className="w-64 shrink-0 bg-void-black border-r border-void-line hidden md:flex flex-col">
        <div className="p-6 flex items-center gap-3 border-b border-void-line">
          <img src="/assets/images/void-logo.png" alt="" className="h-7 w-auto" />
          <span className="font-display text-lg">Admin</span>
        </div>
        <nav className="flex-1 p-4 flex flex-col gap-1 admin-scroll overflow-y-auto">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-4 py-2.5 text-sm rounded transition-colors ${
                  isActive ? 'bg-void-gold text-void-black' : 'text-void-gray hover:text-void-white hover:bg-void-panel'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-void-line">
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2.5 text-sm text-void-gray hover:text-void-white transition-colors"
          >
            Log Out
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-10 admin-scroll overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
