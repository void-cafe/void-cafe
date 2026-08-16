import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

interface Stats {
  menuItems: number
  activeOffers: number
  galleryImages: number
  reservations: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    menuItems: 0,
    activeOffers: 0,
    galleryImages: 0,
    reservations: 0,
  })

  useEffect(() => {
    async function load() {
      const [menu, offers, gallery, reservations] = await Promise.all([
        supabase.from('menu_items').select('id', { count: 'exact', head: true }),
        supabase.from('offers').select('id', { count: 'exact', head: true }).eq('is_active', true),
        supabase.from('gallery_images').select('id', { count: 'exact', head: true }),
        supabase.from('reservations').select('id', { count: 'exact', head: true }),
      ])
      setStats({
        menuItems: menu.count ?? 0,
        activeOffers: offers.count ?? 0,
        galleryImages: gallery.count ?? 0,
        reservations: reservations.count ?? 0,
      })
    }
    load()
  }, [])

  const cards = [
    { label: 'Total Menu Items', value: stats.menuItems },
    { label: 'Active Offers', value: stats.activeOffers },
    { label: 'Gallery Images', value: stats.galleryImages },
    { label: 'Reservations', value: stats.reservations },
  ]

  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {cards.map((c) => (
          <div key={c.label} className="bg-void-black border border-void-line p-6">
            <p className="text-3xl font-display text-void-gold mb-1">{c.value}</p>
            <p className="text-xs tracking-widest2 uppercase text-void-gray">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <a href="/admin/menu" className="btn-gold !py-3 !px-6">Add Item</a>
        <a href="/admin/offers" className="btn-outline !py-3 !px-6">Add Offer</a>
        <a href="/admin/gallery" className="btn-outline !py-3 !px-6">Upload Image</a>
      </div>
    </div>
  )
}
