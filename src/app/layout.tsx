import type { Metadata } from 'next';
import Script from 'next/script';
import { Unbounded, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/layout/AppProviders';

const unbounded = Unbounded({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-unbounded',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Arkavia Digital Solution | Website & Social Media untuk Bisnis',
  description:
    'Bangun kehadiran digital bisnis bersama Arkavia melalui layanan website development dan social media management. Konsultasikan kebutuhan bisnis Anda.',
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    title: 'Arkavia Digital Solution | Website & Social Media untuk Bisnis',
    description:
      'Satu partner untuk membantu UMKM dan bisnis lokal membangun kehadiran digital yang lebih profesional melalui website dan pengelolaan media sosial.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arkavia Digital Solution | Website & Social Media untuk Bisnis',
    description:
      'Layanan website development dan social media management yang terstruktur dan transparan untuk bisnis lokal & UMKM.',
  },
};

const antiFoucScript = `
(function() {
  try {
    var stored = localStorage.getItem('arkavia-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const midtransClientKey = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY;
  const midtransSnapUrl =
    process.env.MIDTRANS_IS_PRODUCTION === 'true'
      ? 'https://app.midtrans.com/snap/snap.js'
      : 'https://app.sandbox.midtrans.com/snap/snap.js';

  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${unbounded.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="font-sans antialiased">
        <Script id="arkavia-theme-init" strategy="beforeInteractive">
          {antiFoucScript}
        </Script>
        {midtransClientKey && (
          <Script
            id="midtrans-snap"
            src={midtransSnapUrl}
            data-client-key={midtransClientKey}
            strategy="afterInteractive"
          />
        )}
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
