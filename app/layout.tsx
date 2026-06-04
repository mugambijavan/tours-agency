import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'KIMMJ Tours & Travels Kenya',
  description: 'Premium tours, safaris, and car hire across Kenya.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
