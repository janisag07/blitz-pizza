# Der Neue Blitz Pizza — Bestell-App

## Kunde
- **Restaurant:** Der Neue Blitz
- **Adresse:** Nürnberger Straße 2, 91560 Heilsbronn
- **Website:** der-neue-blitz.de (Lieferando-powered)
- **Budget:** €1.000
- **Kontakt:** WhatsApp (Janis kennt ihn persönlich)
- **Status:** SICHERER KUNDE

## Anforderungen
1. **Mobile App** (iOS + Android, downloadbar)
2. **Online-Bestellung** über die App
3. **Lieferanzeige** (Bestätigt → Zubereitung → Unterwegs → Geliefert)
4. **Automatischer Bon-Druck** (später mit Besitzer abstimmen)
5. **Zahlungsmethoden** — so viele wie möglich

## Logo & Design
- Neues Logo designen, gleicher Vibe + gleiche Farben wie aktuell
- Farben von der-neue-blitz.de übernehmen

## Noch zu klären mit Besitzer
- Bondrucker Modell + Anschluss
- Apple Developer Account + Google Play Console
- Liefergebiet + Mindestbestellwert + Liefergebühren (von Lieferando holen falls sichtbar)

## Technischer Ansatz
- **Frontend:** React Native (Expo) → iOS + Android
- **Backend:** Supabase (Echtzeit, Auth, DB)
- **Zahlungen:** Stripe (Karte), PayPal, Bar bei Lieferung
- **Push:** Expo Notifications
- **Bon-Druck:** ESC/POS über Print-Server (später)
- **Admin-Panel:** Web-basiert (React)

## Timeline: ~10-14 Tage
1. Menü + Design (2-3d)
2. Bestell-Flow + Warenkorb (2-3d)
3. Backend + Admin (2-3d)
4. Bondrucker (1-2d)
5. Tracking + Push (1-2d)
6. Testing + Store Submission (2-3d)
