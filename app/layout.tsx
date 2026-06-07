import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'SmartNest | هوشمندسازی خانه',
};


export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <html lang='fa' dir='rtl'>
      <body>
        <Navbar/>
        {children}</body>
    </html>
  );
}