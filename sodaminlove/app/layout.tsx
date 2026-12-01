// layout.tsx
import { Cormorant_Garamond, Great_Vibes, Poppins } from 'next/font/google';
import type { Metadata } from 'next';
import { dummyInvitation } from '@/data/invitation';
import './globals.css';

export const metadata: Metadata = {
  title: `${dummyInvitation.bride} & ${dummyInvitation.groom} — ${dummyInvitation.title}`,
  description: dummyInvitation.verseMalay,
};

const scriptFont = Great_Vibes({
  subsets: ['latin'],
  variable: '--font-script',
  weight: '400',
});

const headingFont = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700'],
});

const bodyFont = Poppins({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ms">
      <body className={`${scriptFont.variable} ${headingFont.variable} ${bodyFont.variable}`}>
        {children}
      </body>
    </html>
  )
}