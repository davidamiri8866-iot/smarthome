import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'SmartNest | هوشمندسازی خانه',
};


export default async function LocaleLayout({
  children
}: {
  children: React.ReactNode;
  
}) {
  

  return (
    <html lang='fa' dir='rtl'>
      <body>
        <Navbar/>
        {children}</body>
    </html>
  );
}