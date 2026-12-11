import type { Metadata, Viewport } from 'next';
import { Allura, Roboto } from 'next/font/google';
import './globals.css';

const script = Allura({ weight: '400', subsets: ['latin'], variable: '--font-script', display: 'swap' });
const sans = Roboto({ weight: ['400', '500', '700'], subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  title: 'JJ Performing Arts Academy | Music, Dance, Theatre & Yoga in Bengaluru',
  description: 'Music, dance, theatre and fitness classes for every age in Bellandur and Sarjapur, Bengaluru.',
  icons: { icon: '/logo-dark.png' },
};
export const viewport: Viewport = { themeColor: '#121117' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${script.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
