# Supabase Backend & Admin Panel Setup Guide

This guide walks you through connecting your portfolio (`index.html`) and Admin Panel (`admin.html`) to **Supabase** in ~5 minutes.

Once connected:
- Anything you **post, edit, or delete** in `admin.html` is saved in your Supabase PostgreSQL database (and images/PDFs in Supabase Storage).
- Your live portfolio (`index.html`) automatically fetches and displays your latest Supabase data.
- Visitor contact form submissions and newsletter signups are saved securely to Supabase and appear in your Admin Panel **Messages** tab.

---

## Step 1: Create a Free Supabase Project

1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard) and sign in.
2. Click **New project**, choose a name (e.g. `my-portfolio`), set a strong database password, pick a region near you, and click **Create new project**.

---

## Step 2: Run the Database Schema & Security Policies

1. In your Supabase project dashboard, open **SQL Editor** in the left sidebar.
2. Click **New query**.
3. Copy the entire contents of `supabase/schema.sql` and paste it into the editor, then click **Run**.
   - This creates all tables (`profile`, `projects`, `mobile_apps`, `skills`, `skill_bars`, `services`, `experiences`, `testimonials`, `resume_docs`, `contact_messages`, `newsletter_subscribers`), enables **Row Level Security (RLS)** on every table, and creates the public `portfolio-assets` Storage bucket.
4. *(Optional but recommended)* Open another **New query**, paste the contents of `supabase/seed.sql`, and click **Run** to preload your existing portfolio content so you can immediately see and edit it in `admin.html`.

---

## Step 3: Create Your Admin Login & Lock Down Signups

1. In Supabase Dashboard, go to **Authentication → Users** and click **Add user → Create new user**.
2. Enter your email address and a strong password, check **Auto Confirm User**, and click **Create user**.
3. **Important Security Step**: Go to **Authentication → Sign In / Providers → Email** and **turn OFF** *"Allow new users to sign up"* (or *"Enable sign ups"*).
   - Because RLS allows authenticated users to edit your portfolio, disabling public signups ensures **only you** can sign in to `admin.html`.

---

## Step 4: Connect Your Portfolio to Supabase

1. In Supabase Dashboard, go to **Project Settings → API** (or **Data API / API Keys**).
2. Copy:
   - **Project URL** (e.g. `https://abcdefghijklmno.supabase.co`)
   - **anon / publishable** key (starts with `eyJ...` or `sb_publishable_...`) — **never** use the `service_role` / secret key in frontend code!
3. Open `js/supabase-config.js` and paste your values:

```javascript
const SUPABASE_CONFIG = {
  url: 'https://your-project-id.supabase.co',
  anonKey: 'your-anon-publishable-key',
  storageBucket: 'portfolio-assets',
};
```

*(Tip: You can also paste your Project URL and anon key directly on the first-run setup screen of `admin.html` to test locally right away.)*

---

## Step 5: Post from Admin & View Live on Portfolio

1. Serve your portfolio locally (e.g. VS Code **Live Server**, `npx serve .`, or `python -m http.server 5500`).
2. Open `admin.html` in your browser and sign in with the email and password you created in Step 3.
3. Click **New Project** (or any other section in the sidebar), fill out the form, optionally upload a cover image, and click **Save to Supabase**.
4. Click **View Portfolio** in the top bar (or open `index.html`) — your newly posted project is now fetched live from Supabase and displayed on your portfolio!

---

## Step 6: Deploying to Netlify (`https://maliktechology.netlify.app`)

A `netlify.toml` file is included so your site publishes cleanly and gives you a short `/admin` URL:
- **Live Portfolio**: `https://maliktechology.netlify.app/`
- **Admin Panel**: `https://maliktechology.netlify.app/admin`

Before deploying to Netlify:
1. Make sure your **Project URL** and **anon (publishable) key** are pasted directly into `js/supabase-config.js` (so every visitor's browser loads your live Supabase data — `localStorage` only applies to your own device).
2. In **Supabase Dashboard → Authentication → URL Configuration**:
   - Set **Site URL** to `https://maliktechology.netlify.app`
   - Add `https://maliktechology.netlify.app/**` to **Redirect URLs**
3. Commit and push your changes (or drag-and-drop the folder into Netlify). Everything you post at `https://maliktechology.netlify.app/admin` will immediately save to Supabase and show live on `https://maliktechology.netlify.app/`.
