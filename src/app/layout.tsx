import type { Metadata } from 'next';
import '@/styles/globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Salestext Tax - Digital løsning for skattemessig behandling av tap',
  description: 'Vi bistår eiere og långivere med å få oversikt over skattemessig behandling av endelige tap i tråd med gjeldende skatteregler',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="no">
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
