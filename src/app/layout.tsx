import "./globals.css"
import type { Metadata } from "next"
import { Toaster } from 'react-hot-toast'

// Metadata para el manifest + PWA
export const metadata: Metadata = {
  title: "Agendalo",
  description: "Sistema simple de turnos online",
  themeColor: "#3b82f6",
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/icon-192x192.png", // favicons básicos
    shortcut: "/icons/icon-192x192.png",
    apple: "/icons/icon-512x512.png", // para Apple splash
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/icons/icon-192x192.png" />
        <link rel="apple-touch-icon" href="/icons/icon-512x512.png" />
        <meta name="theme-color" content="#3b82f6" />
      </head>
      <body>
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  )
}
