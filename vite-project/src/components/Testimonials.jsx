import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Clarissa Vance",
    role: "Digital Designer",
    quote: "My eyes felt constantly tired by 4 PM. Switching to Aura's custom blue-light matrix has completely saved my evenings. I can design without the dry strain.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    rotation: "-rotate-2",
    offset: "lg:translate-y-4",
    waveHeights: [12, 24, 16, 32, 20, 8, 16, 28, 14, 36, 18, 10, 24, 16, 8]
  },
  {
    id: 2,
    name: "Dr. Julian Sterling",
    role: "Clinical Researcher",
    quote: "As a pathologist, eye strain is a constant hazard. The optical core of my Aura frames offers zero peripheral distortion. They packaged true clinical quality in a beautiful frame.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    rotation: "rotate-3",
    offset: "lg:translate-y-24",
    waveHeights: [8, 16, 24, 12, 32, 28, 10, 20, 16, 30, 24, 8, 14, 18, 10]
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Landscape Architect",
    quote: "Working outdoors under direct sunlight and reflections used to give me major headaches. The amber UV coatings provide a warm, soothing filter. I'm obsessed with the frames.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    rotation: "-rotate-1",
    offset: "lg:-translate-y-8",
    waveHeights: [16, 8, 20, 32, 14, 28, 12, 36, 20, 10, 24, 16, 8, 18, 12]
  }
];

function VoiceCard({ name, role, quote, image, rotation, offset, waveHeights }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`bg-brand-base border border-brand-sand p-6 md:p-8 rounded-3xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-500 cursor-default ${rotation} ${offset} relative`}
    >
      {/* Decorative Quote Icon */}
      <div className="absolute top-6 right-6 opacity-5">
        <Quote className="w-16 h-16 text-brand-dark" />
      </div>

      {/* Patient Profile */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-sand shadow-inner">
          <img src={image} alt={name} className="w-full h-full object-cover" />
        </div>
        <div className="text-left">
          <h4 className="font-serif text-base font-semibold text-brand-dark leading-tight">{name}</h4>
          <p className="font-sans text-[10px] uppercase tracking-widest text-brand-dark/40 font-bold mt-0.5">{role}</p>
        </div>
      </div>

      {/* Voice Note Styled Wave Player */}
      <div className="bg-brand-sand/35 rounded-2xl p-4 flex items-center gap-4 mb-6 border border-brand-sand/50">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-md ${
            isPlaying 
              ? 'bg-brand-accent text-white hover:bg-brand-accent-light' 
              : 'bg-brand-dark text-brand-base hover:bg-brand-accent'
          }`}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4 fill-current ml-0.5" />
          )}
        </button>

        {/* Audio Wave Bars */}
        <div className="flex items-center gap-1.5 flex-1 h-10 select-none">
          {waveHeights.map((h, i) => (
            <motion.div
              key={i}
              animate={isPlaying ? {
                height: [h * 0.4, h, h * 0.4]
              } : {
                height: h * 0.4
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.05,
                ease: "easeInOut"
              }}
              className={`w-1 rounded-full ${isPlaying ? 'bg-brand-accent' : 'bg-brand-dark/30'}`}
              style={{ height: `${h * 0.4}px` }}
            />
          ))}
        </div>

        <div className="text-xxs font-sans text-brand-dark/40 font-semibold pr-1">
          <Volume2 className="w-3.5 h-3.5 inline mr-1" />
          <span>0:14</span>
        </div>
      </div>

      {/* Quote Statement */}
      <p className="font-sans text-xs md:text-sm text-brand-dark/70 leading-relaxed text-left italic">
        "{quote}"
      </p>
    </motion.div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-24 md:py-36 bg-[#F6F2EA] overflow-hidden relative border-t border-brand-sand">
      {/* Faint oversized quote glyphs */}
      <div className="absolute top-8 left-8 text-brand-accent/[0.14] pointer-events-none -z-10 select-none">
        <span className="font-serif text-[260px] leading-none">“</span>
      </div>
      <div className="absolute bottom-8 right-8 text-brand-accent/[0.14] pointer-events-none -z-10 select-none">
        <span className="font-serif text-[260px] leading-none">”</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Header */}
        <div className="max-w-xl text-left mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-6 bg-brand-accent" />
            <span className="font-sans text-xs tracking-wider uppercase font-semibold text-brand-accent">
              Voice Notes
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-brand-dark leading-tight">
            Stories from our patients.
          </h2>
          <p className="text-brand-dark/60 font-sans text-sm mt-4 leading-relaxed">
            Real feedback from individuals working across heavy screen, creative, and outdoor environments. Click play to listen.
          </p>
        </div>

        {/* Staggered Vertical Card Array */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start pb-12">
          {testimonials.map((test) => (
            <VoiceCard
              key={test.id}
              name={test.name}
              role={test.role}
              quote={test.quote}
              image={test.image}
              rotation={test.rotation}
              offset={test.offset}
              waveHeights={test.waveHeights}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
