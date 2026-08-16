import type {
  BusinessSettings,
  GalleryImage,
  MenuCategory,
  MenuItem,
  Offer,
} from '@/types'

/**
 * DEMO CONTENT
 * ------------
 * Everything in this file is placeholder content so the site is fully
 * browsable before Supabase is connected. Once VITE_SUPABASE_URL /
 * VITE_SUPABASE_ANON_KEY are set, the site reads from the database instead
 * and this file is only used as an offline fallback.
 *
 * Edit real content from /admin — do not edit prices/menu here in production.
 */

export const demoBusinessSettings: BusinessSettings = {
  phone: '0568644083',
  whatsapp: '966568644083',
  instagram_handle: '@void.caf3',
  instagram_url: 'https://www.instagram.com/void.caf3/',
  opening_hours: 'OPEN 24 HOURS',
  address_label: 'Jeddah, Saudi Arabia',
  google_maps_url: '',
}

export const demoCategories: MenuCategory[] = [
  { id: 'coffee', key: 'coffee', label: 'Coffee', sort_order: 1 },
  { id: 'cold-drinks', key: 'cold-drinks', label: 'Cold Drinks', sort_order: 2 },
  { id: 'mocktails', key: 'mocktails', label: 'Mocktails', sort_order: 3 },
  { id: 'food', key: 'food', label: 'Food', sort_order: 4 },
  { id: 'desserts', key: 'desserts', label: 'Desserts', sort_order: 5 },
]

const img = (name: string) => `/assets/images/${name}`

export const demoMenuItems: MenuItem[] = [
  // Food
  { id: 'f1', category_id: 'food', name: 'Signature Burger', description: 'Bold flavors, premium ingredients, crafted with intention.', price_label: 'SAR —', image_url: img('signature-burger.jpg'), is_available: true, is_featured: true, sort_order: 1 },
  { id: 'f2', category_id: 'food', name: 'Crispy Chicken Burger', description: 'Hand-breaded chicken, house sauce, fresh lettuce.', price_label: 'SAR —', image_url: img('chicken-burger.jpg'), is_available: true, is_featured: false, sort_order: 2 },
  { id: 'f3', category_id: 'food', name: 'Loaded Sandwich', description: 'Slow-cooked filling stacked in a toasted sub roll.', price_label: 'SAR —', image_url: img('sandwich-fries-mojito.jpg'), is_available: true, is_featured: false, sort_order: 3 },
  { id: 'f4', category_id: 'food', name: 'Signature Fries', description: 'Seasoned and crisped to order.', price_label: 'SAR —', image_url: img('sandwich-red-drink.jpg'), is_available: true, is_featured: false, sort_order: 4 },

  // Coffee
  { id: 'c1', category_id: 'coffee', name: 'Iced Spanish Latte', description: 'Espresso, condensed milk, cold and silky.', price_label: 'SAR —', image_url: img('iced-mocha.jpg'), is_available: true, is_featured: true, sort_order: 1 },
  { id: 'c2', category_id: 'coffee', name: 'Classic Latte', description: 'Rich espresso balanced with steamed milk.', price_label: 'SAR —', image_url: img('iced-mocha.jpg'), is_available: true, is_featured: false, sort_order: 2 },
  { id: 'c3', category_id: 'coffee', name: 'Mocha', description: 'Espresso, chocolate, whipped cream.', price_label: 'SAR —', image_url: img('iced-mocha.jpg'), is_available: true, is_featured: false, sort_order: 3 },
  { id: 'c4', category_id: 'coffee', name: 'Cold Brew', description: 'Slow-steeped, smooth, no bitterness.', price_label: 'SAR —', image_url: img('iced-mocha.jpg'), is_available: true, is_featured: false, sort_order: 4 },

  // Cold Drinks
  { id: 'd1', category_id: 'cold-drinks', name: 'Mango Passion', description: 'Tropical, chilled, refreshing.', price_label: 'SAR —', image_url: img('void-bar-cocktail.jpg'), is_available: true, is_featured: false, sort_order: 1 },
  { id: 'd2', category_id: 'cold-drinks', name: 'Watermelon Mint', description: 'Cool and crisp, finished with fresh mint.', price_label: 'SAR —', image_url: img('sandwich-fries-mojito.jpg'), is_available: true, is_featured: false, sort_order: 2 },
  { id: 'd3', category_id: 'cold-drinks', name: 'Lychee Lemon', description: 'Floral lychee, bright citrus.', price_label: 'SAR —', image_url: img('void-strawberry-smoothie.jpg'), is_available: true, is_featured: false, sort_order: 3 },
  { id: 'd4', category_id: 'cold-drinks', name: 'Passion Fruit Cooler', description: 'Tart, sweet, served over ice.', price_label: 'SAR —', image_url: img('sandwich-red-drink.jpg'), is_available: true, is_featured: false, sort_order: 4 },

  // Mocktails
  { id: 'm1', category_id: 'mocktails', name: 'Blue Ocean', description: 'A signature blend, cool and coastal.', price_label: 'SAR —', image_url: img('void-bar-cocktail.jpg'), is_available: true, is_featured: false, sort_order: 1 },
  { id: 'm2', category_id: 'mocktails', name: 'Tropical Sunset', description: 'Layered fruit, built to be photographed.', price_label: 'SAR —', image_url: img('void-strawberry-smoothie.jpg'), is_available: true, is_featured: false, sort_order: 2 },
  { id: 'm3', category_id: 'mocktails', name: 'Berry Mojito', description: 'Muddled berries, mint, soda.', price_label: 'SAR —', image_url: img('sandwich-red-drink.jpg'), is_available: true, is_featured: false, sort_order: 3 },

  // Desserts
  { id: 'de1', category_id: 'desserts', name: 'Chocolate Cake', description: 'Dense, rich, served warm.', price_label: 'SAR —', image_url: img('iced-mocha.jpg'), is_available: true, is_featured: false, sort_order: 1 },
  { id: 'de2', category_id: 'desserts', name: 'Lotus Cheesecake', description: 'Creamy cheesecake, caramelized biscuit.', price_label: 'SAR —', image_url: img('void-strawberry-smoothie.jpg'), is_available: true, is_featured: false, sort_order: 2 },
  { id: 'de3', category_id: 'desserts', name: 'Brownie', description: 'Fudgy center, crackled top.', price_label: 'SAR —', image_url: img('iced-mocha.jpg'), is_available: true, is_featured: false, sort_order: 3 },
  { id: 'de4', category_id: 'desserts', name: 'Signature Dessert', description: "The kitchen's own creation.", price_label: 'SAR —', image_url: img('void-strawberry-smoothie.jpg'), is_available: true, is_featured: true, sort_order: 4 },
]

export const demoOffers: Offer[] = []

export const demoGallery: GalleryImage[] = [
  { id: 'g1', image_url: img('void-bar-cocktail.jpg'), caption: 'The VOID bar', is_featured: true, sort_order: 1 },
  { id: 'g2', image_url: img('void-strawberry-smoothie.jpg'), caption: 'Signature blends', is_featured: false, sort_order: 2 },
  { id: 'g3', image_url: img('signature-burger.jpg'), caption: 'Signature Burger', is_featured: true, sort_order: 3 },
  { id: 'g4', image_url: img('chicken-burger.jpg'), caption: 'Crispy Chicken Burger', is_featured: false, sort_order: 4 },
  { id: 'g5', image_url: img('pizza-pepperoni.jpg'), caption: 'From the oven', is_featured: false, sort_order: 5 },
  { id: 'g6', image_url: img('pizza-veggie.jpg'), caption: 'Garden pizza', is_featured: false, sort_order: 6 },
  { id: 'g7', image_url: img('sandwich-fries-mojito.jpg'), caption: 'Loaded Sandwich', is_featured: false, sort_order: 7 },
  { id: 'g8', image_url: img('iced-mocha.jpg'), caption: 'Coffee, redefined', is_featured: true, sort_order: 8 },
]

export const demoWebsiteContent: Record<string, string> = {
  hero_headline_line1: 'WHERE EVERY MOMENT',
  hero_headline_line2: 'HAS A TASTE.',
  hero_description:
    'A modern café experience crafted around exceptional coffee, food, atmosphere and unforgettable moments.',
  about_text:
    'VOID is a modern café and lounge created for people who appreciate great taste, beautiful spaces and memorable experiences.',
  experience_text: 'More than coffee.\nMore than food.\n\nA space designed for conversations, celebrations, work, late nights and unforgettable moments.',
}
