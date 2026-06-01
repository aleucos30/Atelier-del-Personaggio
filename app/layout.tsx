import type { Metadata } from 'next'
import { Cormorant_Garamond, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant"
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair"
});

export const metadata: Metadata = {
  title: 'Atelier del Personaggio di Assia Dellerba | Costumista Cinema e Teatro',
  description: 'Atelier del Personaggio - Costumi per cinema, teatro e televisione a Palermo. Assia Dellerba, costumista professionista con oltre 10 anni di esperienza in produzioni cinematografiche e teatrali italiane.',
  keywords: ['costumista', 'costume design', 'cinema', 'teatro', 'televisione', 'Palermo', 'Sicilia', 'costumi epoca', 'sartoria teatrale', 'Assia Dellerba', 'atelier del personaggio'],
  authors: [{ name: 'Assia Dellerba' }],
  creator: 'Atelier del Personaggio di Assia Dellerba',
  publisher: 'Atelier del Personaggio',
  generator: 'v0.app',
  metadataBase: new URL('https://atelierdelpersonaggio.it'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Atelier del Personaggio di Assia Dellerba',
    description: 'Costumi per cinema, teatro e televisione. Dove l\'arte sartoriale incontra il cinema.',
    url: 'https://atelierdelpersonaggio.it',
    siteName: 'Atelier del Personaggio',
    locale: 'it_IT',
    type: 'website',
    images: [
      {
        url: '/images/logo.jpeg',
        width: 800,
        height: 800,
        alt: 'Atelier del Personaggio - Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atelier del Personaggio di Assia Dellerba',
    description: 'Costumi per cinema, teatro e televisione a Palermo.',
    images: ['/images/logo.jpeg'],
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
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it" className="bg-background">
      <body className={`${cormorant.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
