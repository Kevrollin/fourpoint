import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FourPoint Realty – Find Your Perfect Home in Kenya',
  description: 'Discover premium real estate properties in Kenya with FourPoint Realty. Buy or rent your dream property in Nairobi, Mombasa, and beyond.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
