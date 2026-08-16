import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { demoCategories } from '@/lib/demoData'
import type { MenuCategory, MenuItem } from '@/types'

const emptyItem: Omit<MenuItem, 'id'> = {
  category_id: demoCategories[0].id,
  name: '',
  description: '',
  price_label: 'SAR —',
  image_url: '',
  is_available: true,
  is_featured: false,
  sort_order: 0,
}

export default function AdminMenu() {
  const [categories, setCategories] = useState<MenuCategory[]>(demoCategories)
  const [items, setItems] = useState<MenuItem[]>([])
  const [editing, setEditing] = useState<MenuItem | (typeof emptyItem & { id?: string }) | null>(null)
  const [uploading, setUploading] = useState(false)

  async function loadAll() {
    const [cats, menu] = await Promise.all([
      supabase.from('menu_categories').select('*').order('sort_order'),
      supabase.from('menu_items').select('*').order('sort_order'),
    ])
    if (cats.data) setCategories(cats.data as MenuCategory[])
    if (menu.data) setItems(menu.data as MenuItem[])
  }

  useEffect(() => {
    loadAll()
  }, [])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!editing) return
    const { id, ...payload } = editing as MenuItem
    if (id) {
      await supabase.from('menu_items').update(payload).eq('id', id)
    } else {
      await supabase.from('menu_items').insert([payload])
    }
    setEditing(null)
    loadAll()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this menu item?')) return
    await supabase.from('menu_items').delete().eq('id', id)
    loadAll()
  }

  async function handleImageUpload(file: File) {
    setUploading(true)
    const path = `menu/${Date.now()}-${file.name}`
    const { error } = await supabase.storage.from('void-media').upload(path, file)
    if (!error) {
      const { data } = supabase.storage.from('void-media').getPublicUrl(path)
      setEditing((prev) => (prev ? { ...prev, image_url: data.publicUrl } : prev))
    }
    setUploading(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Menu</h1>
        <button onClick={() => setEditing({ ...emptyItem })} className="btn-gold !py-3 !px-6">
          Add Item
        </button>
      </div>

      <div className="grid gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-void-black border border-void-line p-4"
          >
            {item.image_url && (
              <img src={item.image_url} alt="" className="w-16 h-16 object-cover shrink-0" />
            )}
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{item.name}</p>
              <p className="text-xs text-void-gray truncate">
                {categories.find((c) => c.id === item.category_id)?.label} · {item.price_label}
                {!item.is_available && ' · Hidden'}
                {item.is_featured && ' · Featured'}
              </p>
            </div>
            <button onClick={() => setEditing(item)} className="text-sm text-void-gold shrink-0">
              Edit
            </button>
            <button onClick={() => handleDelete(item.id)} className="text-sm text-void-gray hover:text-red-400 shrink-0">
              Delete
            </button>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-void-gray text-sm">No menu items yet. Connect Supabase and add your first item.</p>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-6" onClick={() => setEditing(null)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSave}
            className="bg-void-charcoal border border-void-line p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto admin-scroll flex flex-col gap-4"
          >
            <h2 className="font-display text-2xl mb-2">{editing.id ? 'Edit Item' : 'Add Item'}</h2>

            <label className="flex flex-col gap-1">
              <span className="text-xs text-void-gray uppercase">Name</span>
              <input
                required
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="input-void"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs text-void-gray uppercase">Description</span>
              <textarea
                rows={2}
                value={editing.description ?? ''}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="input-void resize-none"
              />
            </label>

            <div className="grid grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="text-xs text-void-gray uppercase">Category</span>
                <select
                  value={editing.category_id}
                  onChange={(e) => setEditing({ ...editing, category_id: e.target.value })}
                  className="input-void"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs text-void-gray uppercase">Price</span>
                <input
                  value={editing.price_label}
                  onChange={(e) => setEditing({ ...editing, price_label: e.target.value })}
                  className="input-void"
                  placeholder="SAR —"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="text-xs text-void-gray uppercase">Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0])}
                className="text-sm text-void-gray"
              />
              {uploading && <span className="text-xs text-void-gold">Uploading…</span>}
              {editing.image_url && <img src={editing.image_url} alt="" className="w-full h-32 object-cover mt-2" />}
            </label>

            <div className="flex gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={editing.is_available}
                  onChange={(e) => setEditing({ ...editing, is_available: e.target.checked })}
                />
                Available
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={editing.is_featured}
                  onChange={(e) => setEditing({ ...editing, is_featured: e.target.checked })}
                />
                Featured
              </label>
            </div>

            <div className="flex gap-3 mt-4">
              <button type="submit" className="btn-gold flex-1">Save</button>
              <button type="button" onClick={() => setEditing(null)} className="btn-outline flex-1">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
