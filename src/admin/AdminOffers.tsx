import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Offer } from '@/types'

const empty: Omit<Offer, 'id'> = {
  title: '',
  description: '',
  image_url: '',
  start_date: '',
  end_date: '',
  is_active: true,
}

export default function AdminOffers() {
  const [offers, setOffers] = useState<Offer[]>([])
  const [editing, setEditing] = useState<Offer | (typeof empty & { id?: string }) | null>(null)

  async function load() {
    const { data } = await supabase.from('offers').select('*').order('created_at', { ascending: false })
    if (data) setOffers(data as Offer[])
  }

  useEffect(() => {
    load()
  }, [])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!editing) return
    const { id, ...payload } = editing as Offer
    if (id) await supabase.from('offers').update(payload).eq('id', id)
    else await supabase.from('offers').insert([payload])
    setEditing(null)
    load()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this offer?')) return
    await supabase.from('offers').delete().eq('id', id)
    load()
  }

  async function handleUpload(file: File) {
    const path = `offers/${Date.now()}-${file.name}`
    const { error } = await supabase.storage.from('void-media').upload(path, file)
    if (!error) {
      const { data } = supabase.storage.from('void-media').getPublicUrl(path)
      setEditing((prev) => (prev ? { ...prev, image_url: data.publicUrl } : prev))
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Offers</h1>
        <button onClick={() => setEditing({ ...empty })} className="btn-gold !py-3 !px-6">Add Offer</button>
      </div>

      <div className="grid gap-3">
        {offers.map((o) => (
          <div key={o.id} className="flex items-center gap-4 bg-void-black border border-void-line p-4">
            {o.image_url && <img src={o.image_url} alt="" className="w-16 h-16 object-cover" />}
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{o.title}</p>
              <p className="text-xs text-void-gray">
                {o.is_active ? 'Active' : 'Inactive'}
                {o.start_date && ` · ${o.start_date}`}
                {o.end_date && ` – ${o.end_date}`}
              </p>
            </div>
            <button onClick={() => setEditing(o)} className="text-sm text-void-gold">Edit</button>
            <button onClick={() => handleDelete(o.id)} className="text-sm text-void-gray hover:text-red-400">Delete</button>
          </div>
        ))}
        {offers.length === 0 && <p className="text-void-gray text-sm">No offers yet.</p>}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-6" onClick={() => setEditing(null)}>
          <form onClick={(e) => e.stopPropagation()} onSubmit={handleSave} className="bg-void-charcoal border border-void-line p-8 w-full max-w-lg flex flex-col gap-4">
            <h2 className="font-display text-2xl mb-2">{editing.id ? 'Edit Offer' : 'Add Offer'}</h2>
            <label className="flex flex-col gap-1">
              <span className="text-xs text-void-gray uppercase">Title</span>
              <input required value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} className="input-void" />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs text-void-gray uppercase">Description</span>
              <textarea rows={2} value={editing.description ?? ''} onChange={(e) => setEditing({ ...editing, description: e.target.value })} className="input-void resize-none" />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs text-void-gray uppercase">Image</span>
              <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])} className="text-sm text-void-gray" />
              {editing.image_url && <img src={editing.image_url} alt="" className="w-full h-32 object-cover mt-2" />}
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="text-xs text-void-gray uppercase">Start Date</span>
                <input type="date" value={editing.start_date ?? ''} onChange={(e) => setEditing({ ...editing, start_date: e.target.value })} className="input-void" />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs text-void-gray uppercase">End Date</span>
                <input type="date" value={editing.end_date ?? ''} onChange={(e) => setEditing({ ...editing, end_date: e.target.value })} className="input-void" />
              </label>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={editing.is_active} onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })} />
              Active (visible on website)
            </label>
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
