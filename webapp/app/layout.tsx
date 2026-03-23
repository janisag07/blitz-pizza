import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Der Neue Blitz ⚡ — Pizza · Pasta · Burger · Indisch',
  description: 'Bestelle jetzt online bei Der Neue Blitz! Pizza, Pasta, Burger, Indische Gerichte und mehr.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="theme-color" content="#F86600" />
      </head>
      <body>{children}</body>
    </html>
  )
}
