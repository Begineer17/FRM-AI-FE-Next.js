import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FRM-AI | Advanced Financial Trading Platform',
  description: 'Professional financial trading platform with AI-powered analytics, social trading features, and comprehensive market insights for smart investment decisions.',
  keywords: 'trading, finance, AI, analytics, investment, portfolio, market analysis, social trading',
  authors: [{ name: 'FRM-AI Team' }],
  creator: 'FRM-AI',
  publisher: 'FRM-AI',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://frm-ai.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'FRM-AI | Advanced Financial Trading Platform',
    description: 'Professional financial trading platform with AI-powered analytics and social trading features.',
    url: 'https://frm-ai.com',
    siteName: 'FRM-AI',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'FRM-AI Trading Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FRM-AI | Advanced Financial Trading Platform',
    description: 'Professional financial trading platform with AI-powered analytics and social trading features.',
    images: ['/twitter-image.png'],
    creator: '@frmai',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-site-verification',
    yandex: 'your-yandex-verification',
    yahoo: 'your-yahoo-verification',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
