# VOID.CAFE

Premium café website — Jeddah, Saudi Arabia. Public site + owner-only admin dashboard.

**You own this completely.** The code lives in your GitHub. The site is hosted on your Vercel. The data lives in your Supabase. Nothing is locked to a developer or platform.

---

## 1. What's in this project

```
src/
  components/   Navbar, Footer, WhatsApp button
  sections/     Public site sections (Hero, Menu, Gallery, etc.)
  pages/        Home.tsx — assembles the public site
  admin/        Owner-only dashboard (login, CRUD screens)
  lib/          Supabase client + demo/offline fallback data
  hooks/        Data-fetching hooks (Supabase-first, demo fallback)
  types/        Shared TypeScript types
public/assets/  Your logo + uploaded food/drink photos
supabase/migrations/  Database schema + Row Level Security + seed data
```

The site currently runs on **demo content** (your uploaded photos + the sample menu you approved) so it looks and works correctly even before Supabase is connected. Once you connect Supabase, real data takes over automatically — no code changes needed.

---

## 2. Install and run locally

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
cp .env.example .env
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`). The site will work immediately using demo content.

---

## 3. Connect your own Supabase project

1. Go to [supabase.com](https://supabase.com) and create a free account + new project.
2. In your project: **Project Settings → API** — copy the **Project URL** and **anon public key**.
3. Paste them into your `.env` file:
   ```
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```
4. In Supabase: **SQL Editor → New query** — paste and run `supabase/migrations/0001_init.sql`, then `supabase/migrations/0002_seed.sql`.
   - This creates all tables, enables Row Level Security, and loads the sample menu.
5. **Storage → New bucket** — the migration already creates a `void-media` bucket for images, but confirm it exists and is set to **Public**.
6. Restart `npm run dev`. The site now reads from your real database.

### Why Row Level Security matters
The database — not just the website — enforces who can do what:
- Anyone can **read** the public menu, offers, gallery, and business info.
- Anyone can **submit** a reservation.
- Only a **logged-in owner** can create, edit, or delete anything.

This means even if someone bypassed the website entirely and called the database directly, they still couldn't change your prices or delete your photos.

---

## 4. Create your owner account

There is no public sign-up — by design. You create the one owner account yourself:

1. In Supabase: **Authentication → Users → Add user**.
2. Enter your email and a strong password. Confirm the email if prompted.
3. Go to `/admin` on your site and log in with those credentials.

That's the only account that will ever be able to reach `/admin`. If you ever need a second admin (e.g. a manager), repeat this step yourself in Supabase — there's no in-app way to create one, on purpose.

---

## 5. Push to your GitHub

```bash
git init
git add .
git commit -m "Initial VOID.CAFE build"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/void-cafe.git
git push -u origin main
```

Your `.env` file is already excluded via `.gitignore` — your Supabase keys never get committed.

---

## 6. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project** → import your GitHub repo.
2. Framework preset: **Vite**.
3. Add environment variables (same two as your `.env`):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy. Vercel gives you a live `.vercel.app` URL immediately.

---

## 7. Connect the VOID.CAFE domain

1. Buy/renew the domain wherever you prefer (not done for you — you keep ownership).
2. In Vercel: **Project → Settings → Domains → Add** → enter `void.cafe`.
3. Vercel shows the DNS records to add at your domain registrar (usually an A record or CNAME).
4. Once DNS propagates (minutes to a few hours), `void.cafe` points to your live site.

---

## HOW I CONTROL MY WEBSITE

*(Written for a non-technical owner.)*

1. **My code** lives in my own GitHub repository — I can view, download, or hand it to any developer.
2. **My website** is hosted on my own Vercel account.
3. **My database** (menu, offers, photos, reservations) lives in my own Supabase project.
4. **I log in** by going to `mysite.com/admin` and entering the email/password I created in step 4 above.
5. **To add a menu item**: Admin → Menu → Add Item → fill in name, description, category, upload a photo → Save.
6. **To change a price**: Admin → Menu → click Edit on the item → update the Price field → Save.
7. **To upload a photo**: Admin → Gallery → Upload Image (or use the image picker inside Menu/Offers when adding an item).
8. **To delete a photo**: Admin → Gallery → click Delete under the photo.
9. **To create an offer**: Admin → Offers → Add Offer → fill in title, dates, mark Active → Save. It appears on the site automatically; the Offers section on the site hides itself completely if there are no active offers.
10. **To change my phone number**: Admin → Business Information → update Phone/WhatsApp → Save.
11. **To change Instagram**: Admin → Business Information → update Instagram Handle/URL → Save.
12. **To change opening hours**: Admin → Business Information → Opening Hours → Save.
13. **To change website text** (hero headline, about text, etc.): Admin → Website Content → edit → Save.
14. **To connect the VOID.CAFE domain**: see step 7 above — done once in Vercel.
15. **To back up everything**: 
    - Code: your GitHub repo is already a full backup — clone it anytime.
    - Database: in Supabase, **Database → Backups** (automatic daily backups on paid plans) or **Table Editor → Export** for a manual CSV/JSON export anytime.

---

## Security checklist (already built in)

- No public registration — the only login is the one owner account you create in Supabase.
- `/admin/*` routes redirect to the login page if you're not authenticated.
- Logging out clears the session — the browser Back button can't reveal admin pages afterward.
- Row Level Security in the database blocks writes from anyone who isn't logged in, independent of the website UI.
- No secrets, passwords, or service-role keys are stored in the source code — only in `.env`, which is never committed to GitHub.

## Notes on current build

- **Menu, Offers, Content, and Business Information** admin screens are fully wired to Supabase (create/edit/delete, image upload).
- **Gallery** supports upload, caption, feature, and delete.
- **Categories reordering** and **drag-to-reorder** for menu items aren't built yet — items currently order by the `sort_order` column, editable directly in Supabase's Table Editor if needed. This is a natural next increment.
- The reservation form writes directly to the `reservations` table; a WhatsApp-forwarding integration (e.g. via a Supabase Edge Function calling the WhatsApp Business API) can be added later — it needs its own WhatsApp Business API credentials, which only you can set up.
