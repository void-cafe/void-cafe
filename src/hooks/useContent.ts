import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import {
  demoBusinessSettings,
  demoCategories,
  demoGallery,
  demoMenuItems,
  demoOffers,
  demoWebsiteContent,
} from '@/lib/demoData'
import type {
  BusinessSettings,
  GalleryImage,
  MenuCategory,
  MenuItem,
  Offer,
} from '@/types'

const hasSupabase = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
)

/** Generic loader: tries Supabase, silently falls back to demo data. */
function useSupabaseTable<T>(
  table: string,
  fallback: T[],
  orderBy?: string
) {
  const [data, setData] = useState<T[]>(fallback)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    async function load() {
      if (!hasSupabase) {
        setData(fallback)
        setLoading(false)
        return
      }
      let query = supabase.from(table).select('*')
      if (orderBy) query = query.order(orderBy, { ascending: true })
      const { data: rows, error } = await query
      if (!active) return
      if (error || !rows) {
        console.warn(`[VOID.CAFE] Falling back to demo data for "${table}"`, error?.message)
        setData(fallback)
      } else {
        setData(rows as T[])
      }
      setLoading(false)
    }
    load()
    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table])

  return { data, loading }
}

export function useMenuCategories() {
  return useSupabaseTable<MenuCategory>('menu_categories', demoCategories, 'sort_order')
}

export function useMenuItems() {
  return useSupabaseTable<MenuItem>('menu_items', demoMenuItems, 'sort_order')
}

export function useOffers() {
  const result = useSupabaseTable<Offer>('offers', demoOffers, 'created_at')
  const today = new Date().toISOString().slice(0, 10)
  const active = result.data.filter((o) => {
    if (!o.is_active) return false
    if (o.start_date && o.start_date > today) return false
    if (o.end_date && o.end_date < today) return false
    return true
  })
  return { ...result, data: active }
}

export function useGallery() {
  return useSupabaseTable<GalleryImage>('gallery_images', demoGallery, 'sort_order')
}

export function useBusinessSettings(): BusinessSettings {
  const [settings, setSettings] = useState<BusinessSettings>(demoBusinessSettings)

  useEffect(() => {
    let active = true
    async function load() {
      if (!hasSupabase) return
      const { data, error } = await supabase
        .from('business_settings')
        .select('*')
        .single()
      if (active && !error && data) setSettings(data as BusinessSettings)
    }
    load()
    return () => {
      active = false
    }
  }, [])

  return settings
}

export function useWebsiteContent(): Record<string, string> {
  const [content, setContent] = useState<Record<string, string>>(demoWebsiteContent)

  useEffect(() => {
    let active = true
    async function load() {
      if (!hasSupabase) return
      const { data, error } = await supabase.from('website_content').select('*')
      if (active && !error && data) {
        const map: Record<string, string> = { ...demoWebsiteContent }
        for (const row of data as { key: string; value: string }[]) {
          map[row.key] = row.value
        }
        setContent(map)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [])

  return content
}

export { hasSupabase }
