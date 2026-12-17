import type { Metadata } from 'next';
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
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

export const metadata: Metadata = {
  title: 'EduRig — Simulator Rakit PC Isometric 2.5D',
  description:
    'Platform edukasi STEM interaktif untuk belajar perakitan PC, validasi kompatibilitas komponen, estimasi daya PSU, dan troubleshooting POST.',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="id" className={`${spaceGrotesk.variable} ${jetBrainsMono.variable}`}>
      <body className="min-h-screen overflow-x-clip antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
