import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { demoWebsiteContent } from '@/lib/demoData'

const FIELDS: { key: string; label: string; multiline?: boolean }[] = [
  { key: 'hero_headline_line1', label: 'Hero Headline — Line 1' },
  { key: 'hero_headline_line2', label: 'Hero Headline — Line 2' },
  { key: 'hero_description', label: 'Hero Description', multiline: true },
  { key: 'about_text', label: 'About Section Text', multiline: true },
  { key: 'experience_text', label: 'Experience Section Text', multiline: true },
]

export default function AdminContent() {
  const [values, setValues] = useState<Record<string, string>>(demoWebsiteContent)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('website_content').select('*')
      if (data && data.length) {
        const map: Record<string, string> = { ...demoWebsiteContent }
        for (const row of data as { key: string; value: string }[]) map[row.key] = row.value
        setValues(map)
      }
    }
    load()
  }, [])

  async function handleSave() {
    const rows = FIELDS.map((f) => ({ key: f.key, value: values[f.key] ?? '' }))
    await supabase.from('website_content').upsert(rows, { onConflict: 'key' })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl mb-8">Website Content</h1>

      <div className="flex flex-col gap-6">
        {FIELDS.map((f) => (
          <label key={f.key} className="flex flex-col gap-2">
            <span className="text-xs text-void-gray uppercase tracking-widest2">{f.label}</span>
            {f.multiline ? (
              <textarea
                rows={4}
                value={values[f.key] ?? ''}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
                className="input-void resize-none"
              />
            ) : (
              <input
                value={values[f.key] ?? ''}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
                className="input-void"
              />
            )}
          </label>
        ))}

        <div className="flex items-center gap-4 mt-4">
          <button onClick={handleSave} className="btn-gold !py-3 !px-8">Save Changes</button>
          {saved && <span className="text-void-gold text-sm">Saved.</span>}
        </div>
      </div>
    </div>
  )
}
