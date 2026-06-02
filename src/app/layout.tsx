import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import CustomCursor from '@/components/common/CustomCursor';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
});

const outfit = Outfit({
  variable: '--font-display',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'BMW M4 Coupe | Immersive Digital Experience',
  description:
    'An immersive, cinematic showcase of the BMW M4 Coupe performance dynamics. Designed and developed by Shankar. Featuring real-time 2D vector blueprints and interactive cockpits.',
  keywords: [
    'BMW',
    'M4 Coupe',
    'M Power',
    'TwinPower Turbo',
    'Web3D',
    'Interactive Website',
    'Shankar',
    'Framer Motion',
  ],
  authors: [{ name: 'Shankar', url: 'https://instagram.com/monkey.d.luffy.94' }],
  creator: 'Shankar',
  openGraph: {
    title: 'BMW M4 Coupe | Immersive Digital Experience',
    description:
      'A world-class digital experience showcasing the performance of the BMW M4 Coupe. Designed and developed by Shankar.',
    url: 'https://instagram.com/monkey.d.luffy.94',
    siteName: 'BMW M4 Showcase',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BMW M4 Coupe | Immersive Digital Experience',
    description:
      'An immersive showcase of the BMW M4 Coupe performance. Crafted by Shankar.',
    creator: '@monkey.d.luffy.94',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-background text-white flex flex-col font-sans selection:bg-accent-blue/30 selection:text-white relative">
        {/* Gemini animated background glow blobs */}
        <div className="gemini-bg">
          <div className="gemini-glow-1" />
          <div className="gemini-glow-2" />
          <div className="gemini-glow-3" />
        </div>

        {/* Buttery smooth custom cursor (only renders on desktop hover systems) */}
        <CustomCursor />

        {/* Global floating navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-grow">{children}</main>

        {/* Global footer */}
        <Footer />
      </body>
    </html>
  );
}
