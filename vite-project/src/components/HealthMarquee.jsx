import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Eye, X, Activity } from 'lucide-react';

const tips = [
  {
    id: 1,
    title: "The 20-20-20 Rule",
    short: "Look 20 feet away for 20 seconds, every 20 minutes.",
    detail: "Focusing on digital displays keeps the eye's ciliary muscle contracted, leading to ocular fatigue. Gazing at a distant object relaxes this muscle, reducing fatigue and screen headaches.",
    category: "Exercise",
    actionText: "Try Focus Reset"
  },
  {
    id: 2,
    title: "Conscious Blink Rates",
    short: "Digital screens reduce blinking by 50%. Blink consciously.",
    detail: "Blinking cleanses the cornea and distributes fresh lipids over the eye surface. Placing a mental note to blink maintains healthy hydration and prevents dry-eye friction.",
    category: "Hydration",
    actionText: "Blink Calibration"
  },
  {
    id: 3,
    title: "Contrast Balance Guide",
    short: "Avoid working on high brightness in a pitch-black room.",
    detail: "Extreme contrast forces the pupil to dilate and constrict repeatedly. Use warm, soft ambient backlighting (bias lights) behind your screen to harmonize light ratios.",
    category: "Environment",
    actionText: "Calibrate Contrast"
  },
  {
    id: 4,
    title: "Natural Daylight Breaks",
    short: "Spend 10 minutes outdoors to stimulate eye health.",
    detail: "Daylight triggers dopamine release in the retina, which stabilizes ocular growth and decreases axial length elongation, a major contributor to modern myopia.",
    category: "Biology",
    actionText: "Expose to Daylight"
  }
];

export default function HealthMarquee() {
  const [selectedTip, setSelectedTip] = useState(tips[0]);
  const [exerciseActive, setExerciseActive] = useState(false);

  // Duplicate items for seamless continuous marquee loop
  const marqueeItems = [...tips, ...tips, ...tips];

  return (
    <section id="tips" className="py-24 md:py-36 bg-gradient-to-b from-brand-sand/30 to-brand-base border-t border-brand-sand relative overflow-hidden">
      {/* Horizontal decorative guidelines with ticks */}
      <div className="absolute top-12 left-0 w-full h-[1px] bg-brand-accent/[0.18]" />
      <div className="absolute bottom-12 left-0 w-full h-[1px] bg-brand-accent/[0.18]" />
      <div className="absolute top-12 left-[15%] w-2 h-3 border-l border-brand-accent/40 -translate-y-1" />
      <div className="absolute top-12 left-[80%] w-2 h-3 border-l border-brand-accent/40 -translate-y-1" />
      <div className="absolute bottom-12 left-[30%] w-2 h-3 border-l border-brand-accent/40 -translate-y-1" />
      <div className="absolute bottom-12 left-[70%] w-2 h-3 border-l border-brand-accent/40 -translate-y-1" />
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="px-6 md:px-12 lg:px-24 max-w-2xl text-left mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-6 bg-brand-accent" />
            <span className="font-sans text-xs tracking-wider uppercase font-semibold text-brand-accent">
              Eye Care Tips
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-brand-dark leading-tight">
            Micro-habits for vision longevity.
          </h2>
          <p className="text-brand-dark/60 font-sans text-sm mt-4 leading-relaxed">
            Click on any running tip below to read the clinical rationale and practice interactive eye exercise calibrations.
          </p>
        </div>

        {/* Ticker Container with pure CSS marquee */}
        <div className="relative w-full overflow-hidden border-y border-brand-sand py-8 bg-brand-sand/15 pause-hover">
          {/* Subtle side fade-outs for high-end look */}
          <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-brand-base to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-brand-base to-transparent z-10 pointer-events-none" />

          {/* Marquee Track */}
          <div className="flex w-max gap-8 animate-marquee">
            {marqueeItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSelectedTip(item);
                  setExerciseActive(false);
                }}
                className={`flex items-center gap-4 px-6 py-4 rounded-full border transition-all duration-300 ${
                  selectedTip?.id === item.id
                    ? 'bg-brand-accent text-white border-brand-accent shadow-lg shadow-brand-accent/20'
                    : 'bg-brand-base text-brand-dark border-brand-sand hover:border-brand-accent/50'
                }`}
              >
                <span className="font-sans text-xxs uppercase tracking-wider font-bold opacity-60">
                  {item.category}
                </span>
                <span className="font-serif text-base font-medium">{item.title}</span>
                <Sparkles className={`w-3.5 h-3.5 ${selectedTip?.id === item.id ? 'text-brand-base' : 'text-brand-accent'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Custom styled Marquee Keyframes (injected in standard style tag) */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-33.333%); }
          }
          .animate-marquee {
            animation: marquee 45s linear infinite;
          }
          .pause-hover:hover .animate-marquee {
            animation-play-state: paused;
          }
        `}} />

        {/* Expandable Clinical Rationale Panel (Asymmetric Editorial Card) */}
        <div className="px-6 md:px-12 lg:px-24 mt-16 max-w-5xl mx-auto text-left">
          <AnimatePresence mode="wait">
            {selectedTip && (
              <motion.div
                key={selectedTip.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -25 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-brand-sand/20 rounded-3xl p-8 md:p-12 border border-brand-sand/50 shadow-md relative overflow-hidden"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedTip(null)}
                  className="absolute top-6 right-6 text-brand-dark/40 hover:text-brand-dark transition-colors duration-200"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Left Card Details */}
                <div className="md:col-span-7 flex flex-col justify-between">
                  <div>
                    <span className="font-sans text-xxs uppercase tracking-widest font-bold text-brand-accent bg-brand-accent/10 px-3 py-1 rounded-full">
                      {selectedTip.category} • Science Rationale
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-medium mt-6 text-brand-dark leading-tight">
                      {selectedTip.title}
                    </h3>
                    <p className="font-sans text-sm md:text-base font-semibold text-brand-dark/80 mt-4 leading-relaxed italic">
                      "{selectedTip.short}"
                    </p>
                    <p className="font-sans text-xs md:text-sm text-brand-dark/60 mt-4 leading-relaxed">
                      {selectedTip.detail}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-brand-dark/10">
                    <button
                      onClick={() => setExerciseActive(!exerciseActive)}
                      className="flex items-center gap-2 bg-brand-dark hover:bg-brand-accent text-brand-base px-6 py-3 rounded-full font-sans text-xs uppercase tracking-wider font-semibold transition-all duration-300 shadow-md"
                    >
                      <Activity className="w-4 h-4" />
                      <span>{exerciseActive ? "Reset Calibration" : selectedTip.actionText}</span>
                    </button>
                  </div>
                </div>

                {/* Right Interactive Calibrator Widget */}
                <div className="md:col-span-5 flex items-center justify-center bg-brand-base/60 backdrop-blur-sm rounded-2xl p-6 border border-brand-sand/50 min-h-[220px]">
                  <AnimatePresence mode="wait">
                    {!exerciseActive ? (
                      <motion.div
                        key="widget-intro"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center flex flex-col items-center"
                      >
                        <Eye className="w-12 h-12 text-brand-accent/50 stroke-[1.25] mb-4" />
                        <span className="font-serif text-sm italic text-brand-dark/50">
                          Click action button to launch visual training
                        </span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="widget-active"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="text-center w-full flex flex-col items-center justify-center"
                      >
                        {selectedTip.id === 1 && (
                          <div className="flex flex-col items-center">
                            {/* 20-20-20 Pulsing Circle */}
                            <motion.div
                              animate={{ scale: [1, 1.8, 1] }}
                              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                              className="w-16 h-16 rounded-full bg-brand-accent/25 border border-brand-accent flex items-center justify-center mb-6"
                            >
                              <div className="w-4 h-4 rounded-full bg-brand-accent" />
                            </motion.div>
                            <span className="font-sans text-xxs tracking-widest uppercase font-bold text-brand-accent mb-1 animate-pulse">
                              Inhale • Gaze Distant
                            </span>
                            <span className="font-serif text-xs italic text-brand-dark/60">
                              Focus target: 20 feet away
                            </span>
                          </div>
                        )}

                        {selectedTip.id === 2 && (
                          <div className="flex flex-col items-center">
                            {/* Blink calibration target */}
                            <motion.div
                              animate={{ opacity: [1, 0.1, 1, 1, 0.1, 1] }}
                              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                              className="w-20 h-10 rounded-full border-2 border-brand-accent/70 flex items-center justify-center mb-6 overflow-hidden relative bg-brand-accent/5"
                            >
                              <div className="w-5 h-5 rounded-full bg-brand-accent" />
                            </motion.div>
                            <span className="font-sans text-xxs tracking-widest uppercase font-bold text-brand-accent mb-1">
                              Blink on Fade-Out
                            </span>
                            <span className="font-serif text-xs italic text-brand-dark/60">
                              Resets ocular tear coverage
                            </span>
                          </div>
                        )}

                        {selectedTip.id === 3 && (
                          <div className="flex flex-col items-center w-full px-4">
                            {/* High-Contrast Balancing Visualizer */}
                            <div className="w-full h-12 rounded-lg bg-black flex items-center justify-between p-2 mb-4 border border-brand-sand relative">
                              <motion.div 
                                animate={{ width: ["10%", "90%", "10%"] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="h-full bg-brand-accent/80 rounded"
                              />
                            </div>
                            <span className="font-sans text-xxs tracking-widest uppercase font-bold text-brand-accent mb-1">
                              Iris Adaptation Test
                            </span>
                            <span className="font-serif text-xs italic text-brand-dark/60">
                              Soft backlights mitigate pupil strain
                            </span>
                          </div>
                        )}

                        {selectedTip.id === 4 && (
                          <div className="flex flex-col items-center">
                            {/* Sunlight Spectrum Wheel */}
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                              className="w-16 h-16 rounded-full border-2 border-dashed border-brand-accent flex items-center justify-center mb-4"
                            >
                              <div className="w-8 h-8 rounded-full bg-yellow-400/30 border border-yellow-500 animate-pulse" />
                            </motion.div>
                            <span className="font-sans text-xxs tracking-widest uppercase font-bold text-brand-accent mb-1">
                              Retinal Dopamine Cycle
                            </span>
                            <span className="font-serif text-xs italic text-brand-dark/60">
                              10,000+ lux light intake
                            </span>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
