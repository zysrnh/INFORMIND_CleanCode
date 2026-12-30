import type { Metadata } from 'next';
import { JetBrains_Mono, Oxanium, Russo_One, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
import { LoadingScreen } from '@/components/layout/LoadingScreen';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
});

const oxanium = Oxanium({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-oxanium',
});

const russoOne = Russo_One({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-russo',
});

export const metadata: Metadata = {
  title: 'EduRig — Simulator Rakit PC Isometric 2.5D',
  description:
    'Platform edukasi STEM interaktif untuk belajar perakitan PC, validasi kompatibilitas komponen, estimasi daya PSU, dan troubleshooting POST.',
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('edurig-theme');var t=s==='dark'||s==='light'?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t;}catch(e){}})();`;

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} ${oxanium.variable} ${russoOne.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen overflow-x-clip antialiased">
        <LoadingScreen />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
