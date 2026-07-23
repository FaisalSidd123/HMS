import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Phone, Navigation, ArrowRight } from 'lucide-react';

const locations = [
  {
    id: 1,
    name: "Soho Studio",
    address: "42 Mercer St, New York, NY 10013",
    hours: "Mon - Sat: 10 AM - 7 PM",
    phone: "(212) 555-0142",
    coordinates: { x: 120, y: 160 },
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Brooklyn Loft",
    address: "185 Wythe Ave, Brooklyn, NY 11249",
    hours: "Mon - Sun: 11 AM - 7 PM",
    phone: "(718) 555-0185",
    coordinates: { x: 180, y: 220 },
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Beverly Hills Atelier",
    address: "430 N Camden Dr, Beverly Hills, CA 90210",
    hours: "Tue - Sat: 10 AM - 6 PM",
    phone: "(310) 555-0430",
    coordinates: { x: 320, y: 310 },
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80"
  }
];

export default function StoreLocator() {
  const [activeId, setActiveId] = useState(1);
  const activeLoc = locations.find(loc => loc.id === activeId);

  return (
    <section id="locator" className="py-24 md:py-36 bg-brand-sand/30 overflow-hidden relative border-t border-brand-sand">
      {/* Abstract stylized map route winding in the background */}
      <div className="absolute inset-y-0 left-0 w-[45%] opacity-[0.25] pointer-events-none -z-10">
        <svg viewBox="0 0 300 600" className="w-full h-full stroke-brand-accent fill-none" strokeWidth="2.5" strokeLinecap="round">
          <path d="M -20,60 C 140,110 50,220 180,270 C 270,300 230,420 110,490 C 50,530 130,620 150,680" strokeDasharray="6 6" />
          <circle cx="95" cy="165" r="4" className="fill-brand-accent" />
          <circle cx="180" cy="270" r="4" className="fill-brand-accent" />
          <circle cx="150" cy="480" r="4" className="fill-brand-accent" />
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Header */}
        <div className="max-w-xl text-left mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-6 bg-brand-accent" />
            <span className="font-sans text-xs tracking-wider uppercase font-semibold text-brand-accent">
              Studio Locator
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-brand-dark leading-tight">
            Visit a showroom.
          </h2>
          <p className="text-brand-dark/60 font-sans text-sm mt-4 leading-relaxed">
            Experience our full frame collection in person, consult with resident optometrists, and enjoy custom frame fitting adjustments.
          </p>
        </div>

        {/* Map & List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* List of Studios (Right / Left Depending on size) */}
          <div className="lg:col-span-4 flex flex-col gap-4 order-2 lg:order-1">
            {locations.map((loc) => {
              const isActive = loc.id === activeId;
              return (
                <button
                  key={loc.id}
                  onClick={() => setActiveId(loc.id)}
                  className={`p-6 rounded-2xl border text-left transition-all duration-300 ${
                    isActive
                      ? 'bg-brand-base border-brand-accent shadow-md shadow-brand-accent/5'
                      : 'bg-brand-base/40 border-brand-sand/65 hover:border-brand-accent/40'
                  }`}
                >
                  <span className={`font-sans text-[10px] tracking-wider uppercase font-bold ${
                    isActive ? 'text-brand-accent' : 'text-brand-dark/40'
                  }`}>
                    Showroom 0{loc.id}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-brand-dark mt-1">
                    {loc.name}
                  </h3>
                  <p className="font-sans text-xs text-brand-dark/65 mt-2 flex items-start gap-1.5 leading-relaxed">
                    <MapPin className="w-3.5 h-3.5 text-brand-accent shrink-0 mt-0.5" />
                    <span>{loc.address}</span>
                  </p>
                  
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-brand-sand/60 space-y-2 text-xs font-sans text-brand-dark/60"
                    >
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-brand-accent" />
                        <span>{loc.hours}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-brand-accent" />
                        <span>{loc.phone}</span>
                      </div>
                      <a
                        href="#booking"
                        className="inline-flex items-center gap-1.5 text-brand-accent hover:text-brand-accent-light font-bold text-xxs tracking-wider uppercase pt-2 transition-colors duration-200"
                      >
                        <span>Schedule Consultation</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </motion.div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Interactive Stylized Vector Coordinate Map (Right) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-6 bg-brand-base border border-brand-sand/50 rounded-3xl p-6 shadow-md order-1 lg:order-2">
            
            {/* The Stylized Map Vector */}
            <div className="md:col-span-7 bg-brand-sand/20 rounded-2xl border border-brand-sand/40 relative min-h-[300px] flex items-center justify-center overflow-hidden">
              {/* Map grid lines overlay */}
              <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-brand-accent/5 pointer-events-none" />
              
              {/* Custom SVG coordinates background grid */}
              <svg className="absolute inset-0 w-full h-full stroke-brand-sand/40" strokeWidth="0.5" fill="none">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                
                {/* Concentric rings to make it feel scientific */}
                <circle cx="200" cy="200" r="120" strokeDasharray="3 3" />
                <circle cx="200" cy="200" r="60" strokeDasharray="3 3" />
              </svg>

              {/* Glowing Interactive Pins */}
              {locations.map((loc) => {
                const isActive = loc.id === activeId;
                return (
                  <button
                    key={loc.id}
                    onClick={() => setActiveId(loc.id)}
                    className="absolute cursor-pointer transition-transform duration-300 hover:scale-125 z-20 group"
                    style={{ left: `${loc.coordinates.x}px`, top: `${loc.coordinates.y}px` }}
                  >
                    {/* Ring glow */}
                    <div className={`absolute -inset-2.5 rounded-full filter blur-sm transition-all duration-300 ${
                      isActive ? 'bg-brand-accent/30 animate-pulse' : 'bg-transparent group-hover:bg-brand-accent/15'
                    }`} />
                    
                    {/* Main Dot */}
                    <div className={`w-3.5 h-3.5 rounded-full border border-brand-base flex items-center justify-center shadow-md transition-colors duration-300 ${
                      isActive ? 'bg-brand-accent scale-110' : 'bg-brand-dark group-hover:bg-brand-accent'
                    }`} />

                    {/* Tooltip on Pin Hover */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-brand-dark text-brand-base px-2.5 py-1 rounded-md text-[9px] font-sans font-bold uppercase tracking-wider whitespace-nowrap shadow-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-30">
                      {loc.name}
                    </div>
                  </button>
                );
              })}

              <span className="absolute top-4 left-4 font-sans text-[8px] uppercase tracking-widest text-brand-dark/30 font-bold">
                Showroom Coordinates Matrix
              </span>
            </div>

            {/* Selected Room Interior Photo */}
            <div className="md:col-span-5 flex flex-col justify-between h-full min-h-[250px]">
              <div className="relative flex-1 rounded-2xl overflow-hidden shadow-inner bg-brand-sand/10 border border-brand-sand/40 aspect-[4/3] md:aspect-auto">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeId}
                    src={activeLoc.image}
                    alt={activeLoc.name}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent z-10" />
                <div className="absolute bottom-4 left-4 z-20 text-brand-base text-left">
                  <span className="font-sans text-[8px] uppercase tracking-widest opacity-75 font-semibold">Showroom interior</span>
                  <h4 className="font-serif text-sm font-semibold">{activeLoc.name}</h4>
                </div>
              </div>
              
              <div className="mt-4 flex items-center justify-between text-left">
                <div>
                  <span className="font-sans text-[9px] uppercase tracking-widest text-brand-dark/40 font-bold">Directions</span>
                  <p className="font-serif text-xs italic text-brand-dark/70">Click route to open mapping</p>
                </div>
                <button className="bg-brand-dark hover:bg-brand-accent text-brand-base w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-colors duration-300">
                  <Navigation className="w-4 h-4 fill-current ml-0.5 rotate-45" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
