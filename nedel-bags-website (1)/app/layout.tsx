import type React from "react"
import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { CartProvider } from "@/contexts/cart-context"
import { AuthProvider } from "@/contexts/auth-context"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-display",
})

export const metadata: Metadata = {
  title: "Nedel Bags | Mochilas y Carteras Innovadoras para Estudiantes y Profesionales",
  description:
    "Nedel Bags ofrece mochilas y carteras con lonchera térmica integrada, diseñadas para estudiantes universitarios y profesionales. Prácticas, modernas y funcionales. Envíos a todo Argentina.",
  keywords: [
    "mochilas universitarias",
    "carteras con lonchera",
    "mochilas térmicas",
    "accesorios estudiantes",
    "mochilas funcionales",
    "carteras prácticas",
    "Nedel Bags Argentina",
  ],
  authors: [{ name: "Nedel Bags" }],
  creator: "Nedel Bags",
  publisher: "Nedel Bags",
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://nedelbags.com",
    title: "Nedel Bags | Mochilas y Carteras Innovadoras",
    description:
      "Mochilas y carteras con lonchera térmica integrada. Diseño moderno, funcional y práctico para tu día a día.",
    siteName: "Nedel Bags",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nedel Bags | Mochilas y Carteras Innovadoras",
    description: "Mochilas y carteras con lonchera térmica integrada para estudiantes y profesionales.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  generator: "Next.js",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
  <body className={`${inter.variable} ${poppins.variable} font-sans antialiased min-h-screen bg-[#FAF9F6]`}>
        <AuthProvider>
          <CartProvider>{children}</CartProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
