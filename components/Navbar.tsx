'use client';


import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion } from 'framer-motion';



export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

const switchLocale = (newLocale: string) => {
  window.location.href = `/smartnest/${newLocale}`;
};

  const navLinks = [
    { label: 'صفحه اصلی ', href: '#hero' },
    { label: 'خدمات', href: '#services' },
    { label: 'پروژه‌ها', href: '#projects' },
    { label: 'درباره ما', href: '#about' },
    { label: 'تماس با ما', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 border-b
       border-white/8 bg-[#0a0f1a]/95 backdrop-blur-sm"
    >
      <div className="flex items-center gap-2 font-medium text-white">
        <span className="w-2 h-2 rounded-full bg-blue-500" />
        SmartNest
      </div>

      <div className="hidden md:flex gap-6">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm text-white/50 hover:text-white transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-3">
       
        <button className="text-sm px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors">
         درخواست مشاوره
        </button>
      </div>
    </motion.nav>
  );
}