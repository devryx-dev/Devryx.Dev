import type {Metadata} from 'next';
import './globals.css';
import { GeistMono } from 'geist/font/mono';

export const metadata: Metadata = {
  title: 'Raining Letters Hero',
  description: 'A Matrix-style hero section with raining letters and scrambled text.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistMono.variable} dark`}>
      <head />
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
