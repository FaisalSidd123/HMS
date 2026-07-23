import React from 'react';
import { Eye, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark text-brand-base pt-20 pb-8 px-6 md:px-12 lg:px-24 border-t border-neutral-800 relative overflow-hidden">
      {/* Subtle local noise/grain texture */}
      <div 
        className="absolute inset-0 opacity-[0.065] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }}
      />

      <div className="max-w-7xl mx-auto flex flex-col justify-between h-full">
        
        {/* Upper Column Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-800">
          
          {/* Logo & Pitch */}
          <div className="md:col-span-5 text-left space-y-6">
            <a href="#" className="flex items-center gap-2">
              <Eye className="w-6 h-6 text-brand-accent-light" />
              <span className="font-serif text-lg tracking-[0.25em] font-medium text-brand-base uppercase">
                Aura <span className="text-brand-accent-light">Optica</span>
              </span>
            </a>
            <p className="font-sans text-xs text-brand-base/50 max-w-sm leading-relaxed">
              Precision clinical optometry meets artisanal frame tailoring. Dedicated to preserving visual clarity and aesthetic grace since 2014.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="text-brand-base/50 hover:text-brand-accent-light transition-colors duration-200">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="text-brand-base/50 hover:text-brand-accent-light transition-colors duration-200">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </a>
              <a href="#" className="text-brand-base/50 hover:text-brand-accent-light transition-colors duration-200">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect width="4" height="12" x="2" y="9"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 text-left space-y-4">
            <h5 className="font-serif text-xs font-bold uppercase tracking-wider text-brand-base/30">Science & Care</h5>
            <ul className="space-y-2 text-xs font-sans text-brand-base/60">
              <li><a href="#mission" className="hover:text-brand-base transition-colors duration-200">Ocular Philosophy</a></li>
              <li><a href="#science" className="hover:text-brand-base transition-colors duration-200">Vacuum Deposition</a></li>
              <li><a href="#tips" className="hover:text-brand-base transition-colors duration-200">Micro-habits Guide</a></li>
              <li><a href="#/portal" className="hover:text-brand-base transition-colors duration-200 font-semibold text-brand-accent-light">Staff Portal</a></li>
            </ul>
          </div>

          {/* Studio Links */}
          <div className="md:col-span-3 text-left space-y-4">
            <h5 className="font-serif text-xs font-bold uppercase tracking-wider text-brand-base/30">Locations</h5>
            <ul className="space-y-2 text-xs font-sans text-brand-base/60">
              <li><a href="#locator" className="hover:text-brand-base transition-colors duration-200">Soho, Manhattan</a></li>
              <li><a href="#locator" className="hover:text-brand-base transition-colors duration-200">Wythe Ave, Brooklyn</a></li>
              <li><a href="#locator" className="hover:text-brand-base transition-colors duration-200">Camden Dr, Beverly Hills</a></li>
            </ul>
          </div>

          {/* Back To Top Button */}
          <div className="md:col-span-1 flex items-start justify-end">
            <button
              onClick={handleScrollToTop}
              className="w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center text-brand-base/60 hover:text-brand-base hover:border-brand-accent-light hover:-translate-y-1 transition-all duration-300 shadow-inner"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Lower Full-Width Wordmark */}
        <div className="pt-16 pb-4 select-none pointer-events-none text-center">
          <h1 className="font-serif text-[11vw] leading-none text-brand-base/[0.03] uppercase tracking-[0.2em] whitespace-nowrap font-bold">
            Aura Optica
          </h1>
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] font-sans text-brand-base/30 tracking-wider uppercase pt-8">
          <span>© 2026 Aura Optica. All rights reserved.</span>
          <span>Designed with Clinical Precision</span>
        </div>

      </div>
    </footer>
  );
}
