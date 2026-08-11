import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'API Proxy',
  description: 'Weather API Proxy',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
