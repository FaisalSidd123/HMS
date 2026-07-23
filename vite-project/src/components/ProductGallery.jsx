import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

// Single Tilted Card Sub-component
function ProductCard({ title, category, price, image, isStaggered }) {
  const cardRef = useRef(null);
  
  // Motion values for tracking mouse movement
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for dampening the rotate transitions
  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), springConfig);
  
  // Hover scale & shadow configurations
  const scale = useSpring(useTransform(x, [-0.5, 0.5], [1.02, 1.02]), springConfig);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalize coordinates to ranges between -0.5 and 0.5
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div 
      className={`snap-center shrink-0 w-[80vw] sm:w-[350px] md:w-[380px] lg:w-full ${
        isStaggered ? 'lg:translate-y-16' : ''
      }`}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: "preserve-3d",
        }}
        className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-brand-sand/20 border border-brand-sand/50 shadow-md hover:shadow-2xl transition-shadow duration-300 group cursor-pointer"
      >
        {/* Background Product Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/65 via-brand-dark/10 to-transparent z-10 opacity-70 group-hover:opacity-60 transition-opacity duration-300" />
          <motion.img 
            src={image} 
            alt={title}
            style={{
              transform: "translateZ(-10px) scale(1)",
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </div>

        {/* 3D Floating Interactive Details */}
        <div 
          style={{ transform: "translateZ(40px)" }}
          className="absolute inset-0 flex flex-col justify-between p-6 z-20"
        >
          {/* Top Label Row */}
          <div className="flex justify-between items-start">
            <span className="bg-brand-base/80 backdrop-blur-md px-3 py-1 rounded-full font-sans text-xxs tracking-wider uppercase text-brand-dark font-medium shadow-sm">
              {category}
            </span>
            <div className="bg-brand-accent/95 hover:bg-brand-accent-light w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md transform hover:scale-110 transition-transform duration-300">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>

          {/* Bottom Detail Row */}
          <div className="text-left text-brand-base">
            <h4 className="font-serif text-2xl font-medium tracking-wide mb-1 leading-snug drop-shadow-sm">
              {title}
            </h4>
            <div className="flex justify-between items-center border-t border-brand-base/20 pt-3 mt-1">
              <span className="font-sans text-xs opacity-80 uppercase tracking-widest font-light">Custom Prescription</span>
              <span className="font-serif text-lg font-semibold">{price}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProductGallery() {
  const products = [
    {
      title: "Daily Hydra Contacts",
      category: "Hydro-Gel Lenses",
      price: "$49 / box",
      image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=600&q=80",
      isStaggered: false
    },
    {
      title: "Aura Acetate Frames",
      category: "Prescription Glasses",
      price: "$189",
      image: "https://images.unsplash.com/photo-1577410114274-ef015b5b6d29?w=600&q=80&fm=jpg&fit=crop",
      isStaggered: true
    },
    {
      title: "Solar Amber Shades",
      category: "Polarized Eyewear",
      price: "$210",
      image: "https://images.unsplash.com/photo-1517948430535-1e2469d314fe?w=600&q=80&fm=jpg&fit=crop",
      isStaggered: false
    }
  ];

  return (
    <section id="gallery" className="py-24 md:py-36 bg-brand-sand/15 overflow-hidden relative">
      {/* Subtle gallery dot grid */}
      <div 
        className="absolute inset-0 pointer-events-none -z-10 opacity-[0.16]" 
        style={{
          backgroundImage: "radial-gradient(#B45309 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px"
        }}
      />
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 lg:mb-20">
          <div className="max-w-xl text-left">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-6 bg-brand-accent" />
              <span className="font-sans text-xs tracking-wider uppercase font-semibold text-brand-accent">
                Product Showcase
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif text-brand-dark leading-tight">
              Aesthetics in clarity.
            </h2>
            <p className="text-brand-dark/60 font-sans text-sm mt-4 leading-relaxed">
              Designed in-house, finished by hand. Our curated range spans biological contacts, light weight metals, and polarized lenses.
            </p>
          </div>
          <div className="hidden lg:block">
            <span className="font-serif italic text-sm text-brand-dark/40">
              Hover to tilt • Feel the depth
            </span>
          </div>
        </div>

        {/* Mobile Horizontal Snap Scroll / Desktop Asymmetric Staggered Grid */}
        <div className="flex lg:grid lg:grid-cols-3 gap-8 overflow-x-auto lg:overflow-x-visible pb-10 lg:pb-24 snap-x snap-mandatory scrollbar-none -mx-6 px-6 lg:mx-0 lg:px-0">
          {products.map((prod, index) => (
            <ProductCard 
              key={index}
              title={prod.title}
              category={prod.category}
              price={prod.price}
              image={prod.image}
              isStaggered={prod.isStaggered}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
