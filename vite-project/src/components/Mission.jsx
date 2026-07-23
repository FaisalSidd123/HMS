import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Mission() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const blobY = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  const quote = "We believe that vision is more than simple sight. It is how you engage, perceive, and feel connected to the world around you. Your eyes deserve clinical precision packaged in refined aesthetics.";
  const words = quote.split(" ");

  // Parents container for scroll animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03
      }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0.15, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section ref={containerRef} id="mission" className="py-24 md:py-36 bg-brand-sand/30 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Organic ambient background blob */}
      <motion.div 
        style={{ y: blobY }}
        className="absolute top-1/4 left-0 w-[450px] h-[450px] bg-brand-accent/[0.18] rounded-full blur-3xl pointer-events-none -z-10 -translate-x-1/4"
      />
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Asymmetric Offset-Cropped Portrait Image */}
        <div className="lg:col-span-5 relative flex justify-center order-2 lg:order-1">
          {/* Subtle background card depth */}
          <div className="absolute inset-0 bg-brand-accent/5 rounded-2xl transform translate-x-4 translate-y-4 -z-10" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-2xl w-full max-w-sm lg:max-w-full aspect-[3/4] shadow-2xl relative group"
          >
            {/* Soft ambient lighting overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-brand-accent/5 opacity-80 z-10 transition-opacity duration-500 group-hover:opacity-60" />
            <motion.img
              src="https://images.unsplash.com/photo-1483519173755-be893fab1f46?w=800&q=80&fm=jpg&fit=crop"
              alt="Candid moment of eye focus and clarity"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover"
            />
            {/* Picture label overlay */}
            <div className="absolute bottom-6 left-6 z-20 text-brand-base">
              <span className="font-sans text-xxs tracking-widest uppercase font-semibold opacity-80">
                Aura Studios / 01
              </span>
              <h4 className="font-serif text-sm italic mt-1">Light & Reflection</h4>
            </div>
          </motion.div>
        </div>

        {/* Pull-Quote Editorial Content */}
        <div className="lg:col-span-7 text-left flex flex-col justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-[1px] w-6 bg-brand-accent" />
            <span className="font-sans text-xs tracking-wider uppercase font-semibold text-brand-accent">
              Our Vision Philosophy
            </span>
          </motion.div>

          {/* Staggered Line Reveal as we scroll */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
            className="flex flex-wrap text-2xl md:text-3xl lg:text-4xl font-serif text-brand-dark font-light leading-relaxed select-none mb-8"
          >
            {words.map((word, index) => (
              <motion.span
                key={index}
                variants={wordVariants}
                className="mr-2.5 mb-1.5 hover:text-brand-accent transition-colors duration-300 cursor-default"
              >
                {word}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex gap-12 font-sans border-t border-brand-dark/10 pt-8"
          >
            <div>
              <h5 className="font-serif text-2xl text-brand-accent font-medium">98.4%</h5>
              <p className="text-xxs tracking-wider uppercase text-brand-dark/50 mt-1">Diagnosis Precision</p>
            </div>
            <div>
              <h5 className="font-serif text-2xl text-brand-accent font-medium">100%</h5>
              <p className="text-xxs tracking-wider uppercase text-brand-dark/50 mt-1">Hand-crafted Frames</p>
            </div>
            <div>
              <h5 className="font-serif text-2xl text-brand-accent font-medium">15k+</h5>
              <p className="text-xxs tracking-wider uppercase text-brand-dark/50 mt-1">Happy Patients</p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
