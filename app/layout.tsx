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

const siteUrl = 'https://hanzalakamil.vercel.app'
const portraitUrl =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mayri%20image-bhoUAU7IPhFZO9YkCtRfCbebZx0P2C.png'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Hanzala Kamil | Full-Stack Software Engineer & IoT Engineer',
  description:
    'Hanzala Kamil is a Full-Stack Software Engineer and IoT Engineer in Lahore, Pakistan, building web platforms, backend APIs, AI integrations, and IoT solutions with React, Next.js, NestJS, Node.js, and TypeScript.',
  applicationName: 'Hanzala Kamil Portfolio',
  authors: [{ name: 'Hanzala Kamil', url: siteUrl }],
  creator: 'Hanzala Kamil',
  keywords: [
    'Hanzala Kamil',
    'Full-Stack Software Engineer',
    'IoT Engineer',
    'NestJS Developer',
    'React Developer',
    'Next.js Developer',
    'TypeScript',
    'Lahore',
    'Pakistan',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: siteUrl,
    siteName: 'Hanzala Kamil',
    title: 'Hanzala Kamil | Full-Stack Software Engineer & IoT Engineer',
    description:
      'Full-Stack Software Engineer and IoT Engineer in Lahore, Pakistan. Web platforms, backend APIs, AI integrations, and IoT solutions.',
    firstName: 'Hanzala',
    lastName: 'Kamil',
    images: [
      {
        url: portraitUrl,
        width: 460,
        height: 460,
        alt: 'Hanzala Kamil, Full-Stack Software Engineer & IoT Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Hanzala Kamil | Full-Stack Software Engineer & IoT Engineer',
    description:
      'Full-Stack Software Engineer and IoT Engineer in Lahore, Pakistan.',
    images: [portraitUrl],
  },
  robots: { index: true, follow: true },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Hanzala Kamil',
  jobTitle: 'Full-Stack Software Engineer & IoT Engineer',
  url: siteUrl,
  image: portraitUrl,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lahore',
    addressCountry: 'PK',
  },
  worksFor: { '@type': 'Organization', name: 'Satus Systems' },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Riphah International University',
  },
  knowsAbout: [
    'Full-Stack Development',
    'IoT',
    'React',
    'Next.js',
    'NestJS',
    'Node.js',
    'TypeScript',
    'PostgreSQL',
    'OpenAI API',
    'TTLock',
    'Tuya',
    'WLED',
  ],
  sameAs: [
    'https://github.com/Hanzala-Kamil',
    'https://www.linkedin.com/in/hanzalakamil/',
    'https://www.credly.com/users/hanzala-kamil',
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
