import type { Metadata } from 'next';
import { DM_Sans, Plus_Jakarta_Sans } from 'next/font/google';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AgenAI — Your AI Sprint Team on Demand',
  description:
    'From discovery to deployment, we plug into your stack to prototype, validate, and launch AI experiences your users actually love.',
  openGraph: {
    title: 'AgenAI — Your AI Sprint Team on Demand',
    description:
      'From discovery to deployment, we plug into your stack to prototype, validate, and launch AI experiences your users actually love.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgenAI — Your AI Sprint Team on Demand',
    description:
      'From discovery to deployment, we plug into your stack to prototype, validate, and launch AI experiences your users actually love.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${plusJakarta.variable}`}>
      <body suppressHydrationWarning className="font-sans antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
