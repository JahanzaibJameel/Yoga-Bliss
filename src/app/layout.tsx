import './globals.css';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Inter } from 'next/font/google';
import { LayoutWrapper } from '../components/layout/LayoutWrapper';
import StructuredData from '../components/StructuredData';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap', preload: true });

const themeScript = `(function(){try{var t=localStorage.getItem('yoga-bliss-theme');var s=t?JSON.parse(t):null;var v=s&&s.state&&s.state.theme?s.state.theme:'system';var d=v==='dark'||(v==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.classList.toggle('light',!d);r.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

export const metadata: Metadata = {
  title: {
    default: 'Yoga Bliss - AI-Powered Yoga Platform | Transform Your Mind, Body & Soul',
    template: '%s | Yoga Bliss'
  },
  description: 'Experience the ultimate yoga platform with AI-powered coaching, VR sessions, gamification, and world-class instructors. Start your wellness journey today.',
  keywords: [
    'yoga classes online',
    'ai yoga coach',
    'virtual reality yoga',
    'yoga for beginners',
    'meditation app',
    'wellness platform',
    'online yoga studio',
    'yoga instructor',
    'mindfulness training',
    'fitness and wellness'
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
        url: '/favicon.ico',
        width: 256,
        height: 256,
        alt: 'Yoga Bliss - Transform Your Life',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Yoga Bliss - Transform Your Mind, Body & Soul',
    description: 'Experience the ultimate yoga platform with AI-powered coaching, VR sessions, gamification, and world-class instructors.',
    images: ['/favicon.ico'],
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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <html lang="en" suppressHydrationWarning className={inter.variable} nonce={nonce}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#8b5cf6" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/manifest.json" />
        <StructuredData />
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}
