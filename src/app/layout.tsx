import type { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import localFont from 'next/font/local'

import './globals.css'

const santaCatarina = localFont({
  src: '../../public/fonts/SantaCatarina.otf',
  variable: '--font-santa-catarina',
  display: 'swap',
})

const sammybliss = localFont({
  src: '../../public/fonts/sammybliss-italic.otf',
  variable: '--font-sammybliss',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['cyrillic', 'latin'],
  weight: ['400'],
  variable: '--font-montserrat',
  display: 'swap',
})

const inter = Inter({
  subsets: ['cyrillic', 'latin'],
  weight: ['400'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://wedding.websitedev.cloud'),
  title: 'Денис & Настя — 26.01.27',
  description: 'Приглашение на свадьбу Дениса и Насти — 26 января 2027, Минск',
  openGraph: {
    title: 'Денис & Настя — 26.01.27',
    description: 'Приглашение на свадьбу — 26 января 2027, Минск',
    type: 'website',
    locale: 'ru_RU',
    images: [
      {
        url: '/images/floral-bg.jpg',
        width: 1200,
        height: 630,
        alt: 'Свадьба Дениса и Насти',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Денис & Настя — 26.01.27',
    description: 'Приглашение на свадьбу — 26 января 2027, Минск',
    images: ['/images/floral-bg.jpg'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={`${santaCatarina.variable} ${sammybliss.variable} ${montserrat.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
