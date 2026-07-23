import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function LensDiagram() {
  const containerRef = useRef(null);
  
  // Track scroll position inside this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Transform scroll progress into horizontal split translation for the SVG layers
  // Progress goes from 0.15 (when entering) to 0.7 (when exiting)
  const layer1X = useTransform(scrollYProgress, [0.2, 0.6], [0, -100]); // Outer Hydrophobic
  const layer2X = useTransform(scrollYProgress, [0.2, 0.6], [0, -35]);  // Blue Light Filter
  const layer3X = useTransform(scrollYProgress, [0.2, 0.6], [0, 35]);   // UV Shield
  const layer4X = useTransform(scrollYProgress, [0.2, 0.6], [0, 100]);  // Optical Core

  // Opposing opacity shifts for details
  const opacityLayer1 = useTransform(scrollYProgress, [0.25, 0.35], [0.3, 1]);
  const opacityLayer2 = useTransform(scrollYProgress, [0.33, 0.43], [0.3, 1]);
  const opacityLayer3 = useTransform(scrollYProgress, [0.41, 0.51], [0.3, 1]);
  const opacityLayer4 = useTransform(scrollYProgress, [0.49, 0.59], [0.3, 1]);

  const layers = [
    {
      id: 1,
      name: "Oleophobic & Hydrophobic Shell",
      description: "Repels skin oils, smudge marks, and rain droplets. Lenses stay crystal clear throughout active daily usage.",
      color: "from-blue-200 to-cyan-300",
      accent: "text-blue-500",
      xTransform: layer1X,
      opacityTransform: opacityLayer1
    },
    {
      id: 2,
      name: "Blue-Light Reflection Matrix",
      description: "Selectively filters high-energy visible (HEV) blue light from digital displays, significantly reducing screen eye-fatigue.",
      color: "from-amber-200 to-amber-400",
      accent: "text-amber-600",
      xTransform: layer2X,
      opacityTransform: opacityLayer2
    },
    {
      id: 3,
      name: "UV Absorption Filter",
      description: "Blocks 100% of UVA and UVB rays up to 400nm, protecting corneal health from direct sun exposure and indirect glare.",
      color: "from-orange-300 to-red-400",
      accent: "text-orange-500",
      xTransform: layer3X,
      opacityTransform: opacityLayer3
    },
    {
      id: 4,
      name: "Precision Optical Core",
      description: "Ultra-high-index, lightweight core material shaped with digital diamond-point tooling for zero peripheral refraction distortion.",
      color: "from-yellow-100 to-yellow-300",
      accent: "text-yellow-600",
      xTransform: layer4X,
      opacityTransform: opacityLayer4
    }
  ];

  return (
    <section 
      ref={containerRef} 
      id="science" 
      className="py-24 md:py-36 bg-brand-base border-t border-brand-sand relative overflow-hidden"
    >
      {/* Faint concentric diagnostic circles echoing lens shapes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none -z-10 opacity-[0.22] animate-[spin_100s_linear_infinite]">
        <svg viewBox="0 0 800 800" className="w-full h-full stroke-brand-accent fill-none">
          <circle cx="400" cy="400" r="120" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="400" cy="400" r="220" strokeWidth="1.5" />
          <circle cx="400" cy="400" r="320" strokeWidth="1.5" strokeDasharray="8 8" />
          <circle cx="400" cy="400" r="380" strokeWidth="1.5" />
          <line x1="400" y1="0" x2="400" y2="800" strokeWidth="0.5" strokeDasharray="2 2" />
          <line x1="0" y1="400" x2="800" y2="400" strokeWidth="0.5" strokeDasharray="2 2" />
        </svg>
      </div>

      {/* Radial soft glow overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-accent/[0.12] rounded-full blur-3xl pointer-events-none -z-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Heading */}
        <div className="max-w-xl text-left mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-6 bg-brand-accent" />
            <span className="font-sans text-xs tracking-wider uppercase font-semibold text-brand-accent">
              Lens Science
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-brand-dark leading-tight">
            How light meets design.
          </h2>
          <p className="text-brand-dark/60 font-sans text-sm mt-4 leading-relaxed">
            Our lenses are built through multi-layered vacuum deposition. Scroll down to see the microscopic coatings split apart in clinical precision.
          </p>
        </div>

        {/* Visual & Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Animated SVG Lens Cross-Section (Left) */}
          <div className="lg:col-span-6 flex justify-center items-center relative aspect-square max-w-lg mx-auto w-full">
            {/* Ambient Background Glow */}
            <div className="absolute w-72 h-72 rounded-full bg-brand-accent/5 filter blur-3xl -z-10" />

            <svg viewBox="0 0 500 500" className="w-full h-full select-none">
              <defs>
                <linearGradient id="lensGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.8"/>
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.4"/>
                </linearGradient>
                <linearGradient id="lensGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fde047" stopOpacity="0.8"/>
                  <stop offset="100%" stopColor="#d97706" stopOpacity="0.4"/>
                </linearGradient>
                <linearGradient id="lensGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fdba74" stopOpacity="0.8"/>
                  <stop offset="100%" stopColor="#f97316" stopOpacity="0.4"/>
                </linearGradient>
                <linearGradient id="lensGrad4" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9"/>
                  <stop offset="100%" stopColor="#eab308" stopOpacity="0.6"/>
                </linearGradient>
              </defs>

              {/* Lens layers. SVG coordinates draw curved paths. */}
              {/* Layer 1: Outer Hydrophobic */}
              <motion.path
                d="M 120 100 Q 180 250 120 400 L 140 400 Q 200 250 140 100 Z"
                fill="url(#lensGrad1)"
                style={{ x: layer1X }}
                className="cursor-pointer hover:brightness-110 transition-all duration-300"
              />

              {/* Layer 2: Blue-Light Filter */}
              <motion.path
                d="M 175 100 Q 235 250 175 400 L 195 400 Q 255 250 195 100 Z"
                fill="url(#lensGrad2)"
                style={{ x: layer2X }}
              />

              {/* Layer 3: UV Shield */}
              <motion.path
                d="M 230 100 Q 290 250 230 400 L 250 400 Q 310 250 250 100 Z"
                fill="url(#lensGrad3)"
                style={{ x: layer3X }}
              />

              {/* Layer 4: Precision Optical Core */}
              <motion.path
                d="M 285 100 Q 345 250 285 400 L 320 400 Q 380 250 320 100 Z"
                fill="url(#lensGrad4)"
                style={{ x: layer4X }}
              />

              {/* Dotted lines that connect layers to cards (appear when split) */}
              <g stroke="#B45309" strokeWidth="1.5" strokeDasharray="4 4" fill="none">
                {/* Line 1 */}
                <motion.line 
                  x1="130" y1="160" x2="60" y2="160" 
                  style={{ x: layer1X, opacity: useTransform(scrollYProgress, [0.3, 0.6], [0, 0.8]) }} 
                />
                {/* Line 2 */}
                <motion.line 
                  x1="185" y1="220" x2="80" y2="220" 
                  style={{ x: layer2X, opacity: useTransform(scrollYProgress, [0.35, 0.6], [0, 0.8]) }} 
                />
                {/* Line 3 */}
                <motion.line 
                  x1="240" y1="280" x2="390" y2="280" 
                  style={{ x: layer3X, opacity: useTransform(scrollYProgress, [0.4, 0.6], [0, 0.8]) }} 
                />
                {/* Line 4 */}
                <motion.line 
                  x1="300" y1="340" x2="410" y2="340" 
                  style={{ x: layer4X, opacity: useTransform(scrollYProgress, [0.45, 0.6], [0, 0.8]) }} 
                />
              </g>
            </svg>
          </div>

          {/* Detailed Cards (Right) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {layers.map((layer) => (
              <motion.div
                key={layer.id}
                style={{ opacity: layer.opacityTransform }}
                className="bg-brand-sand/15 hover:bg-brand-sand/35 p-6 rounded-2xl border border-brand-sand/40 hover:border-brand-accent/30 transition-colors duration-300 shadow-sm"
              >
                <div className="flex items-center gap-4 mb-3">
                  <span className={`w-8 h-8 rounded-full bg-gradient-to-br ${layer.color} flex items-center justify-center font-serif text-sm font-semibold ${layer.accent} shadow-inner`}>
                    {layer.id}
                  </span>
                  <h3 className="font-serif text-lg md:text-xl font-medium text-brand-dark">
                    {layer.name}
                  </h3>
                </div>
                <p className="font-sans text-xs md:text-sm text-brand-dark/70 leading-relaxed pl-12">
                  {layer.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
