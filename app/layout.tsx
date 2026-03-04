import type { Metadata } from "next"
import { Playfair_Display, Raleway, Nunito_Sans } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "700"],
  display: "swap",
})

const raleway = Raleway({
  variable: "--font-heading",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
})

const nunito = Nunito_Sans({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Флористика №1 — Свежие цветы и авторские букеты",
  description:
    "База цветов Флористика №1. Авторские букеты, свежие цветы каждый день, доставка за 90 минут. Профессиональные флористы с опытом более 8 лет.",
  keywords: "цветы, букеты, доставка цветов, флористика, авторские букеты, свадебная флористика",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body
        className={`${playfair.variable} ${raleway.variable} ${nunito.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
