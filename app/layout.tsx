import type { Metadata, Viewport } from 'next';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { BUSINESS_CONFIG } from '@/lib/business-config';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const siteUrl =
  process.env.APP_URL?.replace(/\/$/, '') || 'https://ymirrefrigeraciones.com.ar';

export const viewport: Viewport = {
  themeColor: '#0b1120',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Ymir Refrigeraciones | Aire Acondicionado en Río Cuarto',
    template: '%s | Ymir Refrigeraciones',
  },
  description:
    'Técnico matriculado en instalación, limpieza y reparación de aires acondicionados domésticos y del automotor en Río Cuarto y alrededores. Consultá por WhatsApp.',
  keywords: [
    'aire acondicionado rio cuarto',
    'instalacion aire acondicionado rio cuarto',
    'reparacion aire acondicionado rio cuarto',
    'aire acondicionado automotor rio cuarto',
    'carga de gas aire acondicionado rio cuarto',
    'tecnico matriculado aire acondicionado rio cuarto',
    'service split rio cuarto',
    'ymir refrigeraciones',
  ],
  authors: [{ name: BUSINESS_CONFIG.name }],
  creator: BUSINESS_CONFIG.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: siteUrl,
    siteName: BUSINESS_CONFIG.name,
    title: 'Ymir Refrigeraciones | Aire Acondicionado en Río Cuarto',
    description:
      'Instalación y reparación matriculada de aires acondicionados domésticos y del automotor en Río Cuarto y alrededores. Escribinos por WhatsApp.',
    images: [
      {
        url: '/images/hero_hvac_dark_1797702477830.jpg',
        width: 1280,
        height: 720,
        alt: 'Instalación de aire acondicionado split por Ymir Refrigeraciones en Río Cuarto',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ymir Refrigeraciones | Aire Acondicionado en Río Cuarto',
    description:
      'Técnico matriculado en climatización del hogar y aire acondicionado automotor en Río Cuarto y alrededores.',
    images: ['/images/hero_hvac_dark_1797702477830.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="min-h-screen bg-[#0b1120] text-[#f8fafc] antialiased selection:bg-[#38bdf8]/30 selection:text-white"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
