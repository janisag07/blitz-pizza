# Der Neue Blitz Pizza — Mobile App (Phase 1)

React Native Bestell-App für "Der Neue Blitz" Pizza-Lieferservice in Heilsbronn.

## ✅ Phase 1 — Completed Features

- ✅ Expo SDK 52 mit Expo Router (file-based navigation)
- ✅ Bottom Tab Navigation: Home | Menü | Warenkorb | Bestellungen | Profil
- ✅ Komplettes Menü mit **176+ Artikeln** in 11 Kategorien
- ✅ Produkt-Cards mit Name, Beschreibung, Preis, 🌶️ Indikator
- ✅ Produkt-Detail Modal mit Optionen:
  - Pizza: Größe (Ø30cm / 46x33cm Family / 60x40cm Party)
  - Pasta: Nudelsorte (Spaghetti / Rigatoni / Tagliatelle / Penne)
  - Salate: Dressing (Joghurt / Essig-Öl / French / Italian)
  - Fleisch: Beilage-Wahl (Pommes / Wedges / Reis / Kroketten)
- ✅ Zustand Store für Warenkorb (mit Menge, Optionen, Preis-Kalkulation)
- ✅ Warenkorb-Screen mit Badge, Menge ändern, Artikel entfernen
- ✅ Home-Screen mit Logo, CTA, beliebte Gerichte, Angebote
- ✅ Farbschema gemäß PRD (#F86600, #0A3847, #F5F3F1)
- ✅ Deutsche UI-Texte (alles auf Deutsch)

## 📁 Projektstruktur

```
app/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx         # Tab Navigation
│   │   ├── index.tsx            # Home Screen
│   │   ├── menu.tsx             # Menü Screen (Kategorie-Tabs)
│   │   ├── cart.tsx             # Warenkorb Screen
│   │   ├── orders.tsx           # Bestellungen (Platzhalter)
│   │   └── profile.tsx          # Profil (Platzhalter)
│   └── _layout.tsx              # Root Layout
├── components/
│   ├── ProductCard.tsx          # Produkt-Card Komponente
│   └── ProductDetailModal.tsx   # Produkt-Detail Modal
├── constants/
│   └── Colors.ts                # Farbschema
├── data/
│   ├── types.ts                 # TypeScript Interfaces
│   └── menu.ts                  # ALLE 176+ Menü-Artikel
└── store/
    └── cartStore.ts             # Zustand Store für Warenkorb
```

## 🚀 App starten

### Installation

```bash
cd /Users/nani/.openclaw/workspace/projects/blitz-pizza/app
npm install
```

### Development Server

```bash
# iOS Simulator
npx expo start --ios

# Android Emulator
npx expo start --android

# Web Browser (für schnelle Tests)
npx expo start --web

# Expo Go (Scan QR Code mit Smartphone)
npx expo start
```

## 📊 Menü-Daten Übersicht

**Kategorien:**
1. Angebote (7 Menüs)
2. Pizza (37 Pizzen)
3. Pasta (13 Gerichte)
4. Burger (14 Varianten)
5. Salate (11 Salate)
6. Fleischgerichte (7 Gerichte)
7. Fischgerichte (1 Gericht)
8. Indische Gerichte (21 Gerichte)
9. Fingerfood (19 Artikel)
10. Desserts (2 Artikel)
11. Getränke (15 Getränke)

**Gesamt: 147 Produkte** (mit Varianten durch Größen/Optionen = 176+ Artikel)

## 🎨 Farbschema

- **Primary Orange:** `#F86600` (CTAs, Buttons)
- **Dark Teal:** `#0A3847` (Header, Text)
- **Warm Beige:** `#F5F3F1` (Hintergrund)
- **White:** `#FFFFFF` (Cards)
- **Dark Text:** `#121212`
- **Muted Gray:** `#555555` (Sekundärer Text)
- **Spicy Red:** `#DC2626` (🌶️ Indikator)

## 🔮 Nächste Schritte (Phase 2)

- [ ] Supabase Backend Setup
- [ ] Auth (Gast-Bestellung + Account)
- [ ] Checkout-Flow
- [ ] Stripe/PayPal Integration
- [ ] Bestellung absenden

## 📝 Hinweise

- Keine Secrets im Code
- TypeScript für Type-Safety
- React Native StyleSheet (kein NativeWind)
- Alle Preise in Euro (€)
- Scharfe Gerichte markiert mit 🌶️
- Pizza-Größen: +8€ (Family), +14€ (Party)

---

**Built by Mewtu** ⚔️ — Phase 1 Complete
