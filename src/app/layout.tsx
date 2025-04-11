import "./globals.css"
import type { Metadata } from "next"
import { Toaster } from 'react-hot-toast'


export const metadata: Metadata = {
  title: "Agendalo",
  description: "Sistema simple de turnos online",
  themeColor: "#3b82f6",
  manifest: "/manifest.json"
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
        <meta name="theme-color" content="#3b82f6" />
      </head>
      <body>{children}
      <Toaster position="top-center" />
      </body>
      
    </html>
  )
}
