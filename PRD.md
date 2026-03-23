# PRD — Der Neue Blitz Pizza App

## Projekt-Überblick
Mobile Bestell-App für "Der Neue Blitz" Pizza-Lieferservice in Heilsbronn.
iOS + Android (React Native/Expo), Supabase Backend, Stripe/PayPal Payments.

## Design
### Farben (vom Original übernehmen)
- **Primary Orange:** #F86600 (Hauptfarbe, CTAs, Logo-Akzent)
- **Dark Teal:** #0A3847 (Header, Text, dunkle Elemente)
- **Warm Beige:** #F5F3F1 (Hintergrund)
- **White:** #FFFFFF (Cards, Content)
- **Dark Text:** #121212
- **Muted Gray:** #555555 (Sekundärer Text)

### Logo
- Text: "DER NEUE BLITZ" — bold, modern
- Akzent: Blitz-Symbol (⚡) in Orange
- Pizza-Bezug subtil (nicht kitschig)
- Original-Logo URL: https://static.lieferando.de/images/restaurants/de/OQO7335N/logo_465x320.png

### App-Design Vibe
- Modern, clean, warm — wie eine gute Food-App
- Große Produktbilder (Platzhalter wenn keine Fotos)
- Klare Kategorien, einfache Navigation
- Bottom Tab Navigation: Home | Menü | Warenkorb | Bestellungen | Profil

## Screens

### 1. Splash / Home
- Logo, Öffnungsstatus, "Jetzt bestellen" CTA
- Beliebte Gerichte Carousel
- Aktuelle Angebote

### 2. Menü
- Kategorie-Tabs (horizontal scrollbar): Angebote, Pizza, Pasta, Burger, Salate, Fleisch, Indisch, Fingerfood, Desserts, Getränke
- Produkt-Cards: Name, Beschreibung (kurz), Preis, "+" Button
- Scharfe Gerichte: 🌶️ Icon
- Bei Tap auf Produkt: Detail-Modal mit Optionen

### 3. Produkt-Detail (Modal)
- Name, Beschreibung, Preis
- Optionen: Größe (bei Pizza: Ø30cm/Family/Party), Nudelsorte (bei Pasta), Dressing (bei Salaten), Extras/Toppings
- Menge +/-
- "In den Warenkorb" Button

### 4. Warenkorb
- Liste aller Produkte mit Menge, Optionen, Preis
- Zwischensumme
- Liefergebühr
- Gesamtsumme
- "Zur Kasse" Button

### 5. Checkout
- Lieferadresse (mit Google Places Autocomplete optional)
- Zahlungsmethode: Bar, Karte (Stripe), PayPal, Apple Pay, Google Pay
- Bemerkungen (Textfeld)
- Lieferzeit-Schätzung
- "Bestellen" Button

### 6. Bestellstatus (nach Bestellung)
- Status-Timeline: Bestätigt → In Zubereitung → Unterwegs → Geliefert
- Live-Update (Supabase Realtime)
- Bestelldetails

### 7. Bestellhistorie
- Liste vergangener Bestellungen
- "Erneut bestellen" Button

### 8. Profil
- Name, Adresse, Telefon
- Standard-Zahlungsmethode
- Bestellhistorie-Link

## Menü-Daten
Komplettes Menü in: `projects/blitz-pizza/MENU.md`
- 176+ Artikel in 14 Kategorien
- Preise: €2,00 — €35,00
- Besonderheiten: Größen-Optionen (Pizza), Nudelsorte-Wahl (Pasta), Dressing-Wahl (Salate)
- Scharfe Gerichte markiert

## Tech Stack
- **Frontend:** Expo SDK 52+ (React Native, Managed Workflow)
- **Backend:** Supabase (PostgreSQL, Auth, Realtime, Storage)
- **State Management:** Zustand (lightweight)
- **Navigation:** Expo Router (file-based)
- **Payments:** Stripe React Native SDK + PayPal SDK
- **Push Notifications:** Expo Notifications
- **Styling:** NativeWind (Tailwind for RN) oder StyleSheet

## Datenbank-Schema (Supabase)

### categories
- id, name, description, sort_order, is_active

### products
- id, category_id, name, description, price, is_spicy, is_available, image_url, sort_order

### product_options (Größen, Nudelsorten, Dressings)
- id, product_id, option_group (size/pasta_type/dressing/extra), name, price_modifier

### orders
- id, user_id, status (confirmed/preparing/delivering/delivered), total, delivery_fee, payment_method, delivery_address, notes, created_at, updated_at

### order_items
- id, order_id, product_id, quantity, selected_options (JSONB), item_price

### users
- id (Supabase Auth), name, phone, default_address, created_at

## Phase 1 (JETZT): Foundation
1. Expo-Projekt initialisieren
2. Navigation (Bottom Tabs + Stack)
3. Menü-Screen mit allen Kategorien + Produkten (erstmal als JSON-Datei, später Supabase)
4. Produkt-Detail Modal mit Optionen
5. Warenkorb (Zustand Store)
6. Basis-Design mit Farbschema

## Phase 2: Backend + Checkout
1. Supabase Setup (Schema, Seed-Daten)
2. Auth (optional: Gast-Bestellung + Account)
3. Checkout-Flow
4. Stripe Integration
5. Bestellung absenden

## Phase 3: Live-Features
1. Bestellstatus (Realtime)
2. Push Notifications
3. Admin-Panel (Web)
4. Bon-Drucker Integration

## Phase 4: Polish + Launch
1. App Store Assets (Icons, Screenshots)
2. Testing auf echten Geräten
3. App Store Submission
