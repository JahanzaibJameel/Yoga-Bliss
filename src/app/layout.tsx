import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { LayoutWrapper } from '../components/layout/LayoutWrapper';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: {
    default: 'Yoga Bliss - Transform Your Mind, Body & Soul',
    template: '%s | Yoga Bliss'
  },
  description: 'Experience the ultimate yoga platform with AI-powered coaching, VR sessions, gamification, and world-class instructors. Start your wellness journey today.',
  keywords: [
    'yoga',
    'meditation',
    'wellness',
    'fitness',
    'mindfulness',
    'ai coach',
    'virtual reality yoga',
    'online yoga classes',
    'yoga app'
  ],
  authors: [{ name: 'Yoga Bliss Team' }],
  creator: 'Yoga Bliss',
  publisher: 'Yoga Bliss',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://yoga-bliss.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yoga-bliss.vercel.app',
    title: 'Yoga Bliss - Transform Your Mind, Body & Soul',
    description: 'Experience the ultimate yoga platform with AI-powered coaching, VR sessions, gamification, and world-class instructors.',
    siteName: 'Yoga Bliss',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Yoga Bliss - Transform Your Life',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yoga Bliss - Transform Your Mind, Body & Soul',
    description: 'Experience the ultimate yoga platform with AI-powered coaching, VR sessions, gamification, and world-class instructors.',
    images: ['/og-image.jpg'],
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
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#8b5cf6" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="antialiased">
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}
