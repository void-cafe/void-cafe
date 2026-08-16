import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { demoBusinessSettings } from '@/lib/demoData'
import type { BusinessSettings } from '@/types'

export default function AdminSettings() {
  const [settings, setSettings] = useState<BusinessSettings>(demoBusinessSettings)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('business_settings').select('*').single()
      if (data) setSettings(data as BusinessSettings)
    }
    load()
  }, [])

  async function handleSave() {
    await supabase.from('business_settings').upsert([{ id: 1, ...settings }])
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const field = (key: keyof BusinessSettings, label: string, placeholder?: string) => (
    <label className="flex flex-col gap-2">
      <span className="text-xs text-void-gray uppercase tracking-widest2">{label}</span>
      <input
        value={settings[key]}
        placeholder={placeholder}
        onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
        className="input-void"
      />
    </label>
  )

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl mb-8">Business Information</h1>

      <div className="flex flex-col gap-6">
        {field('phone', 'Phone')}
        {field('whatsapp', 'WhatsApp (international format, no + or 0)', 'e.g. 966568644083')}
        {field('instagram_handle', 'Instagram Handle')}
        {field('instagram_url', 'Instagram URL')}
        {field('opening_hours', 'Opening Hours')}
        {field('address_label', 'Address (display text)')}
        {field('google_maps_url', 'Google Maps URL', 'Paste your Google Maps share link')}

        <div className="flex items-center gap-4 mt-4">
          <button onClick={handleSave} className="btn-gold !py-3 !px-8">Save Changes</button>
          {saved && <span className="text-void-gold text-sm">Saved.</span>}
        </div>
      </div>
    </div>
  )
}
