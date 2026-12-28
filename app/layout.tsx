import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RISE Learning Agility Intelligence Platform',
  description: 'Diagnóstico e inteligência organizacional em Learning Agility.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
