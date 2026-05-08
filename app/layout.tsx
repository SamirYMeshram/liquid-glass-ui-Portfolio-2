import type { Metadata } from 'next';
import { Manrope, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/data/site';
import { AmbientScene } from '@/components/liquid/AmbientScene';
import { LiquidDock } from '@/components/liquid/LiquidDock';


const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap'
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: [
    'Samir Meshram',
    'Full Stack Developer',
    'Python Developer',
    'Java Developer',
    'Backend Developer',
    'Portfolio',
    'Frontend Developer',
    'Data Science',
    'Supabase Projects'
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    type: 'website',
    url: siteConfig.url,
    siteName: siteConfig.name
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${spaceGrotesk.variable}`}>
        <div className="forest-backdrop" aria-hidden="true" />
        <AmbientScene />
        <div className="page-shell">{children}</div>
        <LiquidDock />
      </body>
    </html>
  );
}
