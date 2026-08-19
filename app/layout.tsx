import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://mxsentinel.app'),
  title: 'MX Sentinel — Email Infrastructure Observability',
  description: 'Trace email delivery, correlate SMTP, DNS, DMARC and reputation signals, and understand why messages fail with MX Sentinel.',
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false, noimageindex: true, 'max-video-preview': -1, 'max-image-preview': 'none', 'max-snippet': -1 },
  },
  alternates: { canonical: '/' },
  openGraph: {
    title: 'MX Sentinel — Email Infrastructure Observability',
    description: 'See what happened to every message. Understand why delivery failed.',
    url: 'https://mxsentinel.app',
    siteName: 'MX Sentinel',
    type: 'article',
  },
  twitter: { card: 'summary_large_image', title: 'MX Sentinel — Email Infrastructure Observability', description: 'See what happened to every message. Understand why delivery failed.' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
