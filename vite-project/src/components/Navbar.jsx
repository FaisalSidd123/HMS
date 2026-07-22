import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Eye } from 'lucide-react';
import useMagnetic from '../hooks/useMagnetic';

export default function Navbar() {
  const [activeLink, setActiveLink] = useState(null);
  const { ref: btnRef, position: btnPos } = useMagnetic();

  const links = [
    { name: 'Our Mission', href: '#mission' },
    { name: 'Lens Science', href: '#science' },
    { name: 'Product Gallery', href: '#gallery' },
    { name: 'Health Guide', href: '#tips' },
    { name: 'Studio Locator', href: '#locator' },
    { name: 'Staff Portal', href: '#/portal' }
  ];

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 w-full z-50 px-6 py-4 md:px-12 flex justify-between items-center bg-brand-base/80 backdrop-blur-md border-b border-brand-sand/50"
    >
      {/* Brand Logo */}
      <a href="#" className="flex items-center gap-2 group">
        <Eye className="w-6 h-6 text-brand-accent group-hover:scale-110 transition-transform duration-300" />
        <span className="font-serif text-xl tracking-[0.2em] font-medium text-brand-dark uppercase">
          Aura <span className="text-brand-accent">Optica</span>
        </span>
      </a>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-8">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="relative font-sans text-xs tracking-wider uppercase text-brand-dark/70 hover:text-brand-dark transition-colors duration-200 py-1"
            onMouseEnter={() => setActiveLink(link.name)}
            onMouseLeave={() => setActiveLink(null)}
          >
            {link.name}
            {activeLink === link.name && (
              <motion.div
                layoutId="nav-underline"
                className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-accent"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </a>
        ))}
      </div>

      {/* Magnetic Booking CTA */}
      <motion.a
        href="#booking"
        ref={btnRef}
        animate={{ x: btnPos.x, y: btnPos.y }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
        className="flex items-center gap-2 bg-brand-dark text-brand-base px-5 py-2.5 rounded-full font-sans text-xs uppercase tracking-wider font-semibold border border-brand-dark hover:bg-transparent hover:text-brand-dark transition-colors duration-300 shadow-md hover:shadow-lg"
      >
        <Calendar className="w-3.5 h-3.5" />
        <span>Book Eye Scan</span>
      </motion.a>
    </motion.nav>
  );
}
