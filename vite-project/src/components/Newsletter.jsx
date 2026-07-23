import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';

// Custom Count-Up Component
function Counter({ value, suffix = "", duration = 1.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(value.replace(/[^0-9]/g, ''));
    if (isNaN(end)) return;

    const startTime = performance.now();

    const updateCount = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);

      // Easing: easeOutQuad
      const easedProgress = progress * (2 - progress);

      setCount(Math.floor(easedProgress * end));

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(updateCount);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-serif text-3xl md:text-4xl font-semibold text-brand-dark">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Newsletter() {
  const [isFocused, setIsFocused] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="py-24 md:py-36 bg-gradient-to-tr from-[#EBDCCB] via-[#FCFAF5] to-[#EBDCCB] relative overflow-hidden border-t border-brand-sand z-10">
      {/* Scattered thin outline decorative shapes */}
      <div className="absolute top-12 left-12 w-16 h-16 border border-brand-accent/35 rounded-full pointer-events-none -z-10 opacity-80" />
      <div className="absolute bottom-24 right-16 w-24 h-24 border border-brand-accent/35 rounded-full pointer-events-none -z-10 opacity-80" />
      <div className="absolute top-1/4 right-[20%] text-brand-accent/55 font-light text-3xl pointer-events-none -z-10 opacity-80 select-none">
        +
      </div>
      <div className="absolute bottom-1/3 left-[25%] text-brand-accent/55 font-light text-3xl pointer-events-none -z-10 opacity-80 select-none">
        +
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">

        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="h-[1px] w-6 bg-brand-accent" />
          <span className="font-sans text-xs tracking-wider uppercase font-semibold text-brand-accent">
            Vision Journal
          </span>
        </div>

        <h2 className="text-3xl md:text-5xl font-serif text-brand-dark leading-tight max-w-2xl mb-6">
          Stay in focus. Join our weekly publication.
        </h2>

        <p className="text-brand-dark/60 font-sans text-sm max-w-md leading-relaxed mb-12">
          Notes on ocular biology, screen fatigue micro-habits, and priority access to new frame releases.
        </p>

        {/* Input Form with Animated Underline */}
        <div className="w-full max-w-md mb-20 relative">
          <AnimatePresence mode="wait">
            {!subscribed ? (
              <motion.form
                key="journal-form"
                onSubmit={handleSubscribe}
                className="flex items-center relative py-3"
              >
                <Mail className="w-5 h-5 text-brand-dark/40 mr-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="Enter your email address"
                  required
                  className="bg-transparent border-none text-brand-dark text-sm w-full placeholder-brand-dark/40 focus:outline-none pr-10 font-sans"
                />

                <button
                  type="submit"
                  className="absolute right-0 text-brand-dark hover:text-brand-accent transition-colors duration-200"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>

                {/* Animated focus underline */}
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-dark/20" />
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isFocused ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-accent origin-left"
                />
              </motion.form>
            ) : (
              <motion.div
                key="journal-success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-brand-base border border-brand-sand p-4 rounded-2xl flex items-center justify-center gap-3 shadow-md"
              >
                <span className="font-serif text-sm italic text-brand-dark">
                  Thank you. You've been subscribed to the Vision Journal.
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Trust Indicators (Counting Numbers) */}
        <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 border-t border-brand-dark/10 pt-16">
          <div className="flex flex-col items-center">
            <Counter value="15000" suffix="+" />
            <span className="font-sans text-[10px] tracking-wider uppercase text-brand-dark/45 font-bold mt-2">
              Patients Cared For
            </span>
          </div>

          <div className="flex flex-col items-center">
            <Counter value="12" suffix=" yrs" />
            <span className="font-sans text-[10px] tracking-wider uppercase text-brand-dark/45 font-bold mt-2">
              Clinical Practice
            </span>
          </div>

          <div className="flex flex-col items-center col-span-2 md:col-span-1">
            <Counter value="98" suffix="%" />
            <span className="font-sans text-[10px] tracking-wider uppercase text-brand-dark/45 font-bold mt-2">
              Axis Precision Rate
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
