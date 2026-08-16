export type MenuCategoryKey =
  | 'coffee'
  | 'cold-drinks'
  | 'mocktails'
  | 'food'
  | 'desserts'

export interface MenuCategory {
  id: string
  key: MenuCategoryKey
  label: string
  sort_order: number
}

export interface MenuItem {
  id: string
  category_id: string
  name: string
  description: string | null
  price_label: string // e.g. "SAR —" placeholder until real prices are set
  image_url: string | null
  is_available: boolean
  is_featured: boolean
  sort_order: number
  created_at?: string
}

export interface Offer {
  id: string
  title: string
  description: string | null
  image_url: string | null
  start_date: string | null
  end_date: string | null
  is_active: boolean
  created_at?: string
}

export interface GalleryImage {
  id: string
  image_url: string
  caption: string | null
  is_featured: boolean
  sort_order: number
}

export interface WebsiteContent {
  key: string // e.g. 'hero_headline', 'about_text'
  value: string
}

export interface BusinessSettings {
  phone: string
  whatsapp: string
  instagram_handle: string
  instagram_url: string
  opening_hours: string
  address_label: string
  google_maps_url: string
}

export interface Reservation {
  id: string
  name: string
  phone: string
  date: string
  time: string
  guests: number
  special_request: string | null
  status: 'pending' | 'confirmed' | 'cancelled'
  created_at?: string
}
