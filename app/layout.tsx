import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-serif'
});
const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans'
});

export const metadata: Metadata = {
  title: 'Sharon Lawruler, L.L.C. | The Blueprint for Your Business. The Shield for Your Legacy.',
  description: 'Professional legal counsel for Employment Law and Contract Law. Over 35 years of law practice serving Pennsylvania and surrounding areas.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/lawtte-logo.webp',
        type: 'image/webp',
      },
    ],
    shortcut: '/lawtte-logo.webp',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
