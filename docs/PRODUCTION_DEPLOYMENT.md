# 🚀 ByteBuddy Production Deployment Guide (Web, Play Store, Desktop & Global Scale)

This guide explains how to launch **ByteBuddy** live on the web, publish it to the **Google Play Store** as a signed `.aab`, wrap it for Windows/macOS/Linux PCs, and connect **Supabase** for global multi-user cloud sync.

---

## 1. Host Live as a Global PC & Mobile Web App (HTTPS)

Because `index.html`, `styles.css`, `manifest.json`, `sw.js`, and `src/` live at the repository root:

### Option A: Cloudflare Pages / Vercel (Recommended Global CDN)
1. Push your GitHub repository to GitHub.
2. Create a new project in **Cloudflare Pages** or **Vercel** connected to your repo.
3. Set Build Command to *(none / empty)* and Output Directory to `.` (root).
4. Deploy! You get an instant global HTTPS URL (e.g., `https://bytebuddy.pages.dev`) with Service Worker offline caching (`sw.js`) and desktop/mobile **Install App** support enabled.

---

## 2. Publish to the Google Play Store (`.aab`)

> **Important:** Google Play requires a **signed Android App Bundle (`.aab`)**—it rejects raw `.apk` uploads for new releases.

### Path A: Trusted Web Activity (TWA) via **Bubblewrap** *(Fastest & Lightest)*
Use [`mobile/twa-manifest.json`](../mobile/twa-manifest.json) once your HTTPS site is live:

1. Replace `your-bytebuddy-domain.pages.dev` inside [`mobile/twa-manifest.json`](../mobile/twa-manifest.json).
2. Install Bubblewrap CLI and build a signed `.aab`:
   ```bash
   npm install -g @bubblewrap/cli
   cd mobile
   bubblewrap update
   bubblewrap build
   ```
3. Copy `.well-known/assetlinks.json.template` ➔ `.well-known/assetlinks.json`, paste your **Play App Signing SHA-256 certificate fingerprint** from Google Play Console, and redeploy your site so Android hides the Chrome address bar.
4. Upload the generated `.aab` to **Google Play Console**.

### Path B: Native Bundled Shell via **Ionic Capacitor** *(100% Offline Play Store Build)*
Use [`mobile/capacitor.config.json`](../mobile/capacitor.config.json):
```bash
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npx cap sync
npx cap open android
```
Then use **Android Studio ➔ Build ➔ Generate Signed Bundle / APK ➔ Android App Bundle (`.aab`)**.

### Play Store Review Checklist
* **Privacy Policy URL** (live HTTPS page explaining local & cloud storage).
* **Data Safety & IARC Content Rating** forms completed in Play Console.
* **Store Assets:** 512×512 Icon, 1024×500 Feature Graphic, Phone & Tablet screenshots.
* Keep your `.jks` upload keystore backed up safely offline (do **not** commit `.jks` files to Git; add `*.jks` if generated locally).

---

## 3. Native PC Installer (Windows / macOS / Linux)

Beyond zero-install **PWA Install** in Chrome/Edge, you can package a signed native desktop installer using [`desktop/tauri.conf.json`](../desktop/tauri.conf.json):
```bash
npm install -D @tauri-apps/cli
npx tauri init --ci
npx tauri build
```

---

## 4. Enable Global Multi-User Sync & Real-Time Clans (Supabase)

ByteBuddy already includes [`src/core/CloudAdapter.js`](../src/core/CloudAdapter.js) wired into `ApiService` (`src/core/api.js`) and `ClanNetwork` (`src/sections/clan/ClanNetwork.js`). It runs offline-first on `localStorage` by default and upgrades seamlessly when connected to Supabase.

### Step 1: Create the Tables in Supabase SQL Editor
```sql
create table if not exists bytebuddy_profiles (
  username text primary key,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists bytebuddy_clan_hub (
  id text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security (configure policies before production launch)
alter table bytebuddy_profiles enable row level security;
alter table bytebuddy_clan_hub enable row level security;

-- Starter prototype policy (tighten to Supabase Auth JWT uid() for public production!)
create policy "Public read/write profiles" on bytebuddy_profiles for all using (true) with check (true);
create policy "Public read/write clan hub" on bytebuddy_clan_hub for all using (true) with check (true);
```

### Step 2: Connect ByteBuddy
* Either click **Global Cloud Sync** in the **Updates** tab inside the app and enter your Supabase URL + Anon Key, **or** set `window.BYTEBUDDY_CLOUD_CONFIG = { url: "https://YOUR_ID.supabase.co", anonKey: "YOUR_ANON_KEY" };` inside [`index.html`](../index.html) before deploying.
