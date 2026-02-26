import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import { ToastProvider } from "@/components/ui/toast"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
})

export const metadata: Metadata = {
  title: "Larimar Préstamos",
  description: "Sistema financiero profesional para gestión de préstamos y pagos.",
  keywords: ["prestamos", "financiera", "larimar", "sistema financiero"],
  authors: [{ name: "Steliant" }],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body
        className={`${geist.variable} antialiased bg-[#EEF3F7] text-[#0F2A3D]`}
      >
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  )
}
