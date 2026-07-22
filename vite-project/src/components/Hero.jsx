import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Activity, Calendar, ShieldCheck, Cpu, Award } from 'lucide-react';
import useMagnetic from '../hooks/useMagnetic';

const slides = [
  {
    id: 1,
    label: "Surgery",
    eyebrow: "Advanced Ophthalmic Surgery",
    headline: "Precision surgical care for vision correction.",
    description: "Safeguard your sight with advanced clinical procedures. From premium laser lens implants to corneal therapy, our board-certified surgeons restore absolute clarity.",
    image: "https://images.unsplash.com/photo-1770217757395-f14e9c2f601b?w=1920&q=80&fm=jpg&fit=crop",
    scrimStyle: "from-brand-base/70 via-brand-base/30 to-transparent",
    credibility: "Board-Certified Ophthalmology Surgeons",
    credIcon: Award,
    stat: "42k+ Exams Done"
  },
  {
    id: 2,
    label: "Diagnostics",
    eyebrow: "Wavefront Eye Mapping",
    headline: "We map 20,000 unique points on your cornea.",
    description: "Dynamic wavefront diagnostics identify microscopic visual aberrations. Get custom clinical diagnostics with 25x the resolution of standard eye exams.",
    image: "https://images.unsplash.com/photo-1682663946978-48c2c9f8ffe9?w=1920&q=80&fm=jpg&fit=crop",
    scrimStyle: "from-brand-base/70 via-brand-base/35 to-transparent",
    credibility: "FDA-Cleared Wavefront Tech",
    credIcon: Cpu,
    stat: "Clinical Precision"
  },
  {
    id: 3,
    label: "Consultation",
    eyebrow: "Clinical Care Partners",
    headline: "Every vision diagnosis is a clinical partnership.",
    description: "Consult with resident medical professionals. We build dedicated ocular health pathways, tailoring treatment for dry-eye syndroms, glare, and pressure relief.",
    image: "https://images.unsplash.com/photo-1542432389-f0617e6b09bd?w=1920&q=80&fm=jpg&fit=crop",
    scrimStyle: "from-brand-base/70 via-brand-base/30 to-transparent",
    credibility: "Resident Medical Optometrists",
    credIcon: ShieldCheck,
    stat: "12+ Years Practice"
  },
  {
    id: 4,
    label: "Ocular Fitting",
    eyebrow: "Tailored Axis Calibration",
    headline: "Biological design. Calibrated for your life.",
    description: "Our optical specialists adjust frames directly against facial symmetry, aligning custom progressive focal points with your natural posture and pupillary distance.",
    image: "https://images.unsplash.com/photo-1576210117723-cd06449a467d?w=1920&q=80&fm=jpg&fit=crop",
    scrimStyle: "from-brand-base/70 via-brand-base/35 to-transparent",
    credibility: "Hand-Calibrated Optical Focus",
    credIcon: Activity,
    stat: "Bespoke Fittings"
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { ref: ctaRef, position: ctaPos } = useMagnetic();
  
  // Parallax scroll transforms
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 800], [0, 120]);
  const yParallaxFast = useTransform(scrollY, [0, 800], [0, -80]);

  // Handle auto-advancing slides on timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  const activeSlide = slides[currentSlide];
  const headlineWords = activeSlide.headline.split(" ");

  const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };

  const wordVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const ActiveIconComponent = activeSlide.credIcon;

  return (
    <section className="relative h-screen w-full overflow-hidden bg-brand-base flex items-center px-6 md:px-12 lg:px-24">

      {/* Living Slider background images (crossfade) */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={activeSlide.image}
            alt={activeSlide.eyebrow}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: 'easeInOut' }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Scrim: directional gradient overlay matching active slide specs */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className={`absolute inset-0 bg-gradient-to-r ${activeSlide.scrimStyle} z-10`}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-base/60 via-transparent to-brand-base/10 z-10" />
      </div>

      {/* Hero Content Panel (Asymmetric positioning, glassmorphic layout) */}
      <div className="relative z-20 max-w-xl md:max-w-2xl text-left select-none pt-12 md:pt-16">

        {/* Active Slide Copy Content (AnimatePresence for word swap animations) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            variants={textContainerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="bg-brand-base/70 backdrop-blur-md border border-brand-sand/40 p-8 md:p-10 rounded-[28px] shadow-2xl relative"
          >
            {/* Top credibility radar */}
            <div className="inline-flex items-center gap-1.5 bg-brand-accent/15 border border-brand-accent/25 rounded-full px-3 py-1 text-[9px] font-sans font-bold uppercase tracking-wider text-brand-accent mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
              <span>Ocular Clinic Radar • {activeSlide.stat}</span>
            </div>

            {/* Subtitle / Parallax copy */}
            <motion.div
              style={{ y: yParallax }}
              className="flex items-center gap-2.5 mb-3"
            >
              <span className="h-[1.5px] w-5 bg-brand-accent" />
              <span className="font-sans text-[10px] tracking-[0.2em] uppercase font-bold text-brand-dark/50">
                {activeSlide.eyebrow}
              </span>
            </motion.div>

            {/* Large high-contrast Serif Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-brand-dark leading-[1.12] mb-5 font-semibold tracking-tight">
              {headlineWords.map((word, index) => (
                <span key={index} className="inline-block mr-2.5 overflow-hidden">
                  <motion.span variants={wordVariants} className="inline-block">
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Sub-headline description */}
            <motion.p
              variants={wordVariants}
              className="text-brand-dark/70 font-sans text-xs sm:text-sm max-w-lg mb-8 leading-relaxed"
            >
              {activeSlide.description}
            </motion.p>

            {/* Credibility Indicator Strip */}
            <motion.div
              variants={wordVariants}
              className="flex items-center gap-2 mb-6 text-brand-dark/65 font-sans text-xxs font-bold uppercase tracking-widest border-t border-brand-dark/10 pt-4"
            >
              <ActiveIconComponent className="w-4 h-4 text-brand-accent" />
              <span>{activeSlide.credibility}</span>
            </motion.div>

            {/* Dual Action Buttons */}
            <motion.div
              variants={wordVariants}
              className="flex flex-wrap items-center gap-4"
            >
              <motion.a
                ref={ctaRef}
                href="#booking"
                animate={{ x: ctaPos.x, y: ctaPos.y }}
                transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
                className="inline-flex items-center gap-2 bg-brand-accent hover:bg-brand-accent-light text-white font-sans text-xs uppercase tracking-wider font-semibold px-6 py-3.5 rounded-full border border-brand-accent transition-all duration-300 shadow-lg shadow-brand-accent/25"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Clinical Exam</span>
              </motion.a>

              <a
                href="#gallery"
                className="inline-flex items-center gap-2 bg-transparent hover:bg-brand-dark hover:text-brand-base text-brand-dark font-sans text-xs uppercase tracking-wider font-semibold px-6 py-3.5 rounded-full border border-brand-dark/30 hover:border-brand-dark transition-all duration-300"
              >
                <span>Explore Eyewear</span>
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Modern Segmented Progress Slider Indicators */}
        <div className="flex gap-3 md:gap-4 mt-6 w-full px-2">
          {slides.map((slide, idx) => {
            const isActive = idx === currentSlide;
            return (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(idx)}
                className="flex-1 text-left pt-2.5 pb-1 border-t-2 border-brand-dark/10 group focus:outline-none transition-colors duration-200"
              >
                <span className="block font-sans text-[8px] uppercase tracking-widest text-brand-dark/30 group-hover:text-brand-dark/70 font-semibold transition-colors duration-200">
                  {`0${idx + 1}`}
                </span>
                <span className="block font-serif text-[10px] md:text-xs font-bold text-brand-dark/60 group-hover:text-brand-dark transition-colors duration-200 mt-0.5">
                  {slide.label}
                </span>
                <div className="h-[2px] bg-brand-dark/5 w-full mt-2.5 relative overflow-hidden rounded">
                  {isActive && (
                    <motion.div
                      key={currentSlide} // recreate node to trigger animations on transition
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 4.5, ease: "linear" }}
                      className="absolute top-0 left-0 h-full bg-brand-accent"
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>

      </div>

      {/* Floating abstract scroll scroll indicator */}
      <motion.div
        style={{ y: yParallaxFast }}
        className="absolute bottom-16 right-16 hidden lg:flex flex-col items-end z-20"
      >
        <span className="text-[14px] font-serif italic text-brand-dark/40 mb-1">
          Scroll to explore
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-dark/40 to-transparent" />
      </motion.div>
    </section>
  );
}
