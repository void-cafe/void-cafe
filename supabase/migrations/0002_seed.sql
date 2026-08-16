-- ============================================================
-- VOID.CAFE — Demo/seed data
-- Safe to run once after 0001_init.sql. Everything here is
-- editable/deletable later from /admin.
-- ============================================================

insert into business_settings (id, phone, whatsapp, instagram_handle, instagram_url, opening_hours, address_label, google_maps_url)
values (1, '0568644083', '966568644083', '@void.caf3', 'https://www.instagram.com/void.caf3/', 'OPEN 24 HOURS', 'Jeddah, Saudi Arabia', '')
on conflict (id) do nothing;

insert into menu_categories (id, key, label, sort_order) values
  ('coffee', 'coffee', 'Coffee', 1),
  ('cold-drinks', 'cold-drinks', 'Cold Drinks', 2),
  ('mocktails', 'mocktails', 'Mocktails', 3),
  ('food', 'food', 'Food', 4),
  ('desserts', 'desserts', 'Desserts', 5)
on conflict (id) do nothing;

insert into menu_items (category_id, name, description, price_label, is_available, is_featured, sort_order) values
  ('food', 'Signature Burger', 'Bold flavors, premium ingredients, crafted with intention.', 'SAR —', true, true, 1),
  ('food', 'Crispy Chicken Burger', 'Hand-breaded chicken, house sauce, fresh lettuce.', 'SAR —', true, false, 2),
  ('food', 'Loaded Sandwich', 'Slow-cooked filling stacked in a toasted sub roll.', 'SAR —', true, false, 3),
  ('food', 'Signature Fries', 'Seasoned and crisped to order.', 'SAR —', true, false, 4),
  ('coffee', 'Iced Spanish Latte', 'Espresso, condensed milk, cold and silky.', 'SAR —', true, true, 1),
  ('coffee', 'Classic Latte', 'Rich espresso balanced with steamed milk.', 'SAR —', true, false, 2),
  ('coffee', 'Mocha', 'Espresso, chocolate, whipped cream.', 'SAR —', true, false, 3),
  ('coffee', 'Cold Brew', 'Slow-steeped, smooth, no bitterness.', 'SAR —', true, false, 4),
  ('cold-drinks', 'Mango Passion', 'Tropical, chilled, refreshing.', 'SAR —', true, false, 1),
  ('cold-drinks', 'Watermelon Mint', 'Cool and crisp, finished with fresh mint.', 'SAR —', true, false, 2),
  ('cold-drinks', 'Lychee Lemon', 'Floral lychee, bright citrus.', 'SAR —', true, false, 3),
  ('cold-drinks', 'Passion Fruit Cooler', 'Tart, sweet, served over ice.', 'SAR —', true, false, 4),
  ('mocktails', 'Blue Ocean', 'A signature blend, cool and coastal.', 'SAR —', true, false, 1),
  ('mocktails', 'Tropical Sunset', 'Layered fruit, built to be photographed.', 'SAR —', true, false, 2),
  ('mocktails', 'Berry Mojito', 'Muddled berries, mint, soda.', 'SAR —', true, false, 3),
  ('desserts', 'Chocolate Cake', 'Dense, rich, served warm.', 'SAR —', true, false, 1),
  ('desserts', 'Lotus Cheesecake', 'Creamy cheesecake, caramelized biscuit.', 'SAR —', true, false, 2),
  ('desserts', 'Brownie', 'Fudgy center, crackled top.', 'SAR —', true, false, 3),
  ('desserts', 'Signature Dessert', 'The kitchen''s own creation.', 'SAR —', true, true, 4);

insert into website_content (key, value) values
  ('hero_headline_line1', 'WHERE EVERY MOMENT'),
  ('hero_headline_line2', 'HAS A TASTE.'),
  ('hero_description', 'A modern café experience crafted around exceptional coffee, food, atmosphere and unforgettable moments.'),
  ('about_text', 'VOID is a modern café and lounge created for people who appreciate great taste, beautiful spaces and memorable experiences.'),
  ('experience_text', E'More than coffee.\nMore than food.\n\nA space designed for conversations, celebrations, work, late nights and unforgettable moments.')
on conflict (key) do nothing;

-- Note: menu item and gallery images reference /assets/images/*.jpg by
-- default in the demo build. Once you upload real photos through
-- /admin/menu and /admin/gallery, they'll be stored in Supabase Storage
-- and use full https:// URLs instead.
