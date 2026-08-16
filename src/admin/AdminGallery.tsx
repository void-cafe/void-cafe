import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { GalleryImage } from '@/types'

export default function AdminGallery() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [uploading, setUploading] = useState(false)

  async function load() {
    const { data } = await supabase.from('gallery_images').select('*').order('sort_order')
    if (data) setImages(data as GalleryImage[])
  }

  useEffect(() => {
    load()
  }, [])

  async function handleUpload(file: File) {
    setUploading(true)
    const path = `gallery/${Date.now()}-${file.name}`
    const { error } = await supabase.storage.from('void-media').upload(path, file)
    if (!error) {
      const { data } = supabase.storage.from('void-media').getPublicUrl(path)
      await supabase.from('gallery_images').insert([
        { image_url: data.publicUrl, caption: '', is_featured: false, sort_order: images.length },
      ])
      load()
    }
    setUploading(false)
  }

  async function toggleFeatured(img: GalleryImage) {
    await supabase.from('gallery_images').update({ is_featured: !img.is_featured }).eq('id', img.id)
    load()
  }

  async function updateCaption(img: GalleryImage, caption: string) {
    await supabase.from('gallery_images').update({ caption }).eq('id', img.id)
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this photo?')) return
    await supabase.from('gallery_images').delete().eq('id', id)
    load()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Gallery</h1>
        <label className="btn-gold !py-3 !px-6 cursor-pointer">
          {uploading ? 'Uploading…' : 'Upload Image'}
          <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])} />
        </label>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((img) => (
          <div key={img.id} className="bg-void-black border border-void-line p-3">
            <img src={img.image_url} alt="" className="w-full h-40 object-cover mb-3" />
            <input
              defaultValue={img.caption ?? ''}
              placeholder="Caption"
              onBlur={(e) => updateCaption(img, e.target.value)}
              className="input-void !py-1.5 !text-sm w-full mb-2"
            />
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs text-void-gray">
                <input type="checkbox" checked={img.is_featured} onChange={() => toggleFeatured(img)} />
                Featured
              </label>
              <button onClick={() => handleDelete(img.id)} className="text-xs text-void-gray hover:text-red-400">
                Delete
              </button>
            </div>
          </div>
        ))}
        {images.length === 0 && <p className="text-void-gray text-sm col-span-full">No photos yet — upload your first image.</p>}
      </div>
    </div>
  )
}
