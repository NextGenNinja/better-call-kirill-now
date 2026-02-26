import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { apiGet } from '@/lib/api';

const inter = Inter({ subsets: ['cyrillic', 'latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['cyrillic', 'latin'], variable: '--font-playfair' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://better-call-kirill-now.ru';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Веб‑разработчик — современные и стильные сайты',
    template: 'Кирилл Тухватуллин - Веб-разработчик'
  },
  description: 'Разработка современных, быстрых и SEO‑оптимизированных сайтов под ключ.',
  keywords: ['веб-разработчик', 'создание сайтов', 'лендинг', 'сайт под ключ', 'UI/UX', 'SEO', 'Next.js', 'React'],
  authors: [{ name: 'Кирилл Тххватуллин' }],
  creator: 'Кирилл Тухватуллин',
  alternates: { canonical: '/' },
  icons: {
    icon: '/icon.png',
    apple: '/icon.png'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Портфолио веб‑разработчика',
    description: 'Современные и стильные сайты. Дизайн, разработка, SEO.',
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Портфолио веб‑разработчика' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Портфолио веб‑разработчика',
    description: 'Современные и стильные сайты. Дизайн, разработка, SEO.',
    images: ['/opengraph-image.png']
  }
};

type ContactLink = { id: string; label: string; href: string; sort: number };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const contacts = await apiGet<ContactLink[]>('/public/contacts').catch(() => [] as ContactLink[]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Кирилл Тухватуллин',
    jobTitle: 'Web‑дизайнер / Веб‑разработчик',
    url: siteUrl,
    sameAs: contacts
      .map((c) => c.href)
      .filter((h) => typeof h === 'string' && h.startsWith('http'))
  };

  return (
    <html lang="ru" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        {/* global animated background */}
        <div className="site-bg" aria-hidden="true" />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header contacts={contacts} />
        <main className="pb-24">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
