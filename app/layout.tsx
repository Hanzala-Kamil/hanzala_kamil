import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'Hanzala Kamil — Full-Stack Engineer',
  description:
    'Full-Stack Software Engineer in Lahore, Pakistan building web platforms, backend APIs, AI integrations, and IoT solutions with React, Next.js, NestJS, and Flutter.',
  authors: [{ name: 'Hanzala Kamil' }],
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} motion-safe:scroll-smooth bg-surface`}
    >
      <body className="min-h-screen bg-surface font-body text-on-surface antialiased selection:bg-primary selection:text-on-primary">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
