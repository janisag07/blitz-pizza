# Der Neue Blitz ⚡ — Web-App

**Premium mobile-first Pizza-Bestell-App** gebaut mit Next.js 14, TypeScript, Tailwind CSS und Framer Motion.

## ✨ Features

- 🍕 **Vollständiges Menü** — Alle 158+ Artikel aus MENU.md
- 📱 **Mobile-First Design** — Optimiert für 390px Breite (iPhone)
- 🎨 **Premium UI** — Glassmorphism, Smooth Animations, Gradient Header
- 🛒 **Warenkorb** — Persistent mit localStorage (Zustand)
- 💳 **Checkout** — Formular mit Floating Labels, Adresse speichern
- ✅ **Bestellbestätigung** — Mit CSS Konfetti-Effekt
- 📦 **Order Tracking** — Animierter Stepper, Auto-Advance Demo-Modus
- 🌶️ **Filter** — Suche, Kategorien, Spicy-Marker
- 🎯 **Touch-Optimiert** — Min 44px Touch Targets überall

## 🎨 Design

**Farbschema:**
- Primary: `#F86600` (Orange)
- Secondary: `#0A3847` (Dark Teal)
- Background: `#FAFAF8` (Warm White)
- Card: `#FFFFFF`
- Spicy: `#EF4444`
- Success: `#22C55E`

**Design-Elemente:**
- Glassmorphism Cards (backdrop-blur + semi-transparent)
- Gradient Orange→Teal Header
- Framer Motion Animationen (stagger, spring, fade)
- Bottom Navigation mit Badge
- Skeleton Loading States
- Food-Emoji statt Bilder (schneller, platzsparend)
- Safe Area Padding (iPhone Notch)

## 🏗️ Tech Stack

- **Next.js 14** (App Router, Static Export)
- **TypeScript**
- **Tailwind CSS** (mobile-first utilities)
- **Framer Motion** (smooth animations)
- **Zustand** (global cart state mit localStorage persistence)
- **Lucide React** (modern icons)

## 📦 Installation

```bash
npm install
```

## 🚀 Development

```bash
npm run dev
# Öffne http://localhost:3000
```

## 🏭 Build für Production

```bash
npm run build
# Output: out/
```

Die App wird als statische HTML/CSS/JS Dateien nach `out/` exportiert.

## 🌐 GitHub Pages Deployment

1. **Repository erstellen** auf GitHub (z.B. `blitz-pizza`)
2. **Settings → Pages** → Source: "GitHub Actions"
3. **Workflow erstellen**: `.github/workflows/nextjs.yml`

```yaml
name: Deploy Next.js to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: "20"
      - name: Install dependencies
        run: npm ci
        working-directory: ./webapp
      - name: Build
        run: npm run build
        working-directory: ./webapp
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./webapp/out

  deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

4. **Push** → Automatisches Deployment

Die App ist dann erreichbar unter: `https://<username>.github.io/blitz-pizza/`

## 📱 Screens

1. **Home** — Hero, beliebte Gerichte, Angebote, Öffnungszeiten, Kontakt
2. **Menü** — Suche, Kategorie-Tabs, 158+ Produkt-Cards
3. **Produkt-Detail** — Bottom Sheet Modal mit Optionen, Live-Preis
4. **Warenkorb** — Artikel-Liste, Menge ändern, Swipe-to-delete, Zwischensumme
5. **Checkout** — Formular (Name, Telefon, Adresse), Zahlungsmethode
6. **Bestellbestätigung** — Konfetti-Effekt, Bestellnummer, Lieferzeit
7. **Order Tracking** — Vertikaler Stepper (Bestätigt → Zubereitung → Unterwegs → Geliefert)
8. **Bottom Navigation** — Home, Menü, Warenkorb (mit Badge), Bestellungen, Profil

## 📊 Struktur

```
webapp/
├── app/
│   ├── layout.tsx       # Root Layout
│   ├── page.tsx         # Main App (Navigation Logic)
│   └── globals.css      # Tailwind + Custom CSS
├── components/
│   ├── HomePage.tsx
│   ├── MenuPage.tsx
│   ├── ProductDetail.tsx
│   ├── CartPage.tsx
│   ├── CheckoutPage.tsx
│   ├── OrderConfirmation.tsx
│   ├── OrderTracking.tsx
│   └── BottomNav.tsx
├── data/
│   └── menu.ts          # ALLE 158+ Menü-Items
├── store/
│   └── cart.ts          # Zustand Store (Warenkorb + Orders)
├── types/
│   └── menu.ts          # TypeScript Typen
├── next.config.js       # Static Export + basePath
├── tailwind.config.ts   # Farben + Theme
└── package.json
```

## 🎯 Qualitätsanspruch

> "Es muss perfekt sein. Es muss besonders sein."  
> — Janis

Diese App sieht aus wie eine **€10.000 App**, gebaut für **€1.000**.

- ✅ Mobile-first, touch-optimiert
- ✅ Smooth Animationen überall
- ✅ Premium Glassmorphism Design
- ✅ Alle 158+ Artikel integriert
- ✅ Persistent Cart (localStorage)
- ✅ Static Export (GitHub Pages ready)
- ✅ Performance-optimiert
- ✅ Deutsche UI-Texte

## 📝 Nächste Schritte

- [ ] Echte Restaurant-Adresse + Telefon eintragen
- [ ] Echte Zahlungsintegration (Stripe/PayPal)
- [ ] Backend für echte Bestellungen
- [ ] Push-Benachrichtigungen bei Statusänderung
- [ ] Produkt-Bilder statt Emoji (optional)

---

**Built by Mewtu ⚔️** — Premium. Polished. Besonders.
