import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, CheckCircle, Sparkles, Smartphone } from 'lucide-react';

export default function BookingTryOn() {
  // Booking States
  const [studio, setStudio] = useState("Soho Studio");
  const [selectedDate, setSelectedDate] = useState("July 24");
  const [selectedTime, setSelectedTime] = useState("11:00 AM");
  const [isBooked, setIsBooked] = useState(false);

  const studios = ["Soho Studio", "Brooklyn Studio", "Beverly Hills"];
  const dates = [
    { day: "Thu", date: "23", month: "July" },
    { day: "Fri", date: "24", month: "July" },
    { day: "Sat", date: "25", month: "July" },
    { day: "Mon", date: "27", month: "July" },
    { day: "Tue", date: "28", month: "July" }
  ];
  const times = ["09:30 AM", "11:00 AM", "01:30 PM", "03:00 PM", "04:30 PM"];

  return (
    <section id="booking" className="py-24 md:py-36 bg-brand-base relative overflow-hidden border-t border-brand-sand z-10">
      {/* Diagonal soft-color band (amber-to-cream gradient at an angle) */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] h-[55%] bg-gradient-to-r from-brand-accent/[0.14] via-brand-sand/85 to-brand-base -z-10 pointer-events-none transform -rotate-6"
      />
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: AR Try-On Smartphone Simulation */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center relative">
            <div className="absolute w-72 h-72 rounded-full bg-brand-accent/5 filter blur-3xl -z-10" />
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[280px] sm:w-[320px] aspect-[9/18.5] rounded-[40px] border-[10px] border-brand-dark bg-brand-dark shadow-2xl overflow-hidden group"
            >
              {/* Phone Camera Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-brand-dark rounded-b-2xl z-40 flex items-center justify-center">
                <div className="w-3.5 h-3.5 rounded-full bg-neutral-900 border border-neutral-800" />
              </div>

              {/* Try-on Screen Content */}
              <div className="absolute inset-0 z-10">
                {/* Loop-scanning green laser line */}
                <motion.div
                  animate={{ y: ["0%", "100%", "0%"] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-0 w-full h-[2px] bg-brand-accent shadow-[0_0_15px_rgba(180,83,9,0.8)] z-30 pointer-events-none"
                />

                <img
                  src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=600&q=80"
                  alt="Aura AR Try-on simulation face"
                  className="w-full h-full object-cover grayscale-[20%] group-hover:scale-105 transition-transform duration-[4000ms] ease-out"
                />
                
                {/* Shadow/Contrast overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-brand-dark/10" />

                {/* Floating AR Labels */}
                <div className="absolute bottom-6 left-4 right-4 z-20 flex flex-col gap-2">
                  <div className="bg-brand-base/80 backdrop-blur-md p-3 rounded-xl border border-brand-sand/50 text-left shadow-sm">
                    <span className="font-sans text-[8px] uppercase tracking-widest text-brand-dark/40 font-bold block">
                      Active Tracker
                    </span>
                    <h5 className="font-serif text-sm font-semibold text-brand-dark mt-0.5">
                      Aura Acetate: Tortoise
                    </h5>
                    <div className="flex justify-between items-center mt-2 text-[9px] font-sans text-brand-dark/60 border-t border-brand-sand/50 pt-1.5">
                      <span>Facial Width: 142mm</span>
                      <span className="text-brand-accent font-bold">Perfect Match</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-brand-base font-sans font-semibold px-2">
                    <span className="flex items-center gap-1">
                      <Smartphone className="w-3 h-3" />
                      AR Engine Active
                    </span>
                    <span className="text-yellow-400">98% Fit Accuracy</span>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Context tag below device */}
            <div className="mt-6 text-center">
              <span className="font-serif text-sm italic text-brand-dark/50">
                Experience instant AR try-on inside our Booking Engine
              </span>
            </div>
          </div>

          {/* Right Side: Appointment Booking Widget */}
          <div className="lg:col-span-7 text-left">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-[1px] w-6 bg-brand-accent" />
                <span className="font-sans text-xs tracking-wider uppercase font-semibold text-brand-accent">
                  Interactive Scheduler
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-serif text-brand-dark leading-tight mb-8">
                Consult a vision curator.
              </h2>
            </div>

            {/* Main Interactive Booking Window */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="bg-brand-sand/15 border border-brand-sand/50 rounded-3xl p-6 md:p-8 shadow-md relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {!isBooked ? (
                  <motion.div 
                    key="booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    {/* STEP 1: STUDIO LOCATION */}
                    <div>
                      <label className="flex items-center gap-2 font-sans text-xxs uppercase tracking-widest text-brand-dark/50 font-bold mb-3">
                        <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                        1. Choose Studio Location
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {studios.map((s) => (
                          <button
                            key={s}
                            onClick={() => setStudio(s)}
                            className={`px-3 py-2.5 rounded-xl border text-xxs font-sans font-bold tracking-wider uppercase transition-all duration-300 ${
                              studio === s
                                ? 'bg-brand-dark text-brand-base border-brand-dark shadow-sm'
                                : 'bg-brand-base text-brand-dark/70 border-brand-sand hover:border-brand-accent/50'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* STEP 2: DATE SELECTOR */}
                    <div>
                      <label className="flex items-center gap-2 font-sans text-xxs uppercase tracking-widest text-brand-dark/50 font-bold mb-3">
                        <Calendar className="w-3.5 h-3.5 text-brand-accent" />
                        2. Select Date
                      </label>
                      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                        {dates.map((d) => {
                          const id = `${d.month} ${d.date}`;
                          const active = selectedDate === id;
                          return (
                            <button
                              key={id}
                              onClick={() => setSelectedDate(id)}
                              className={`flex flex-col items-center justify-center p-3 rounded-xl min-w-[70px] border transition-all duration-300 ${
                                active
                                  ? 'bg-brand-accent text-white border-brand-accent shadow-md shadow-brand-accent/15'
                                  : 'bg-brand-base text-brand-dark border-brand-sand hover:border-brand-accent/50'
                              }`}
                            >
                              <span className="font-sans text-[10px] tracking-wider uppercase opacity-65 mb-1 font-semibold">{d.day}</span>
                              <span className="font-serif text-lg font-bold">{d.date}</span>
                              <span className="font-sans text-[8px] uppercase tracking-wider opacity-65 mt-0.5">{d.month}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* STEP 3: TIME SLOTS */}
                    <div>
                      <label className="flex items-center gap-2 font-sans text-xxs uppercase tracking-widest text-brand-dark/50 font-bold mb-3">
                        <Clock className="w-3.5 h-3.5 text-brand-accent" />
                        3. Pick Time Slot
                      </label>
                      <div className="flex flex-wrap gap-2.5">
                        {times.map((t) => (
                          <button
                            key={t}
                            onClick={() => setSelectedTime(t)}
                            className={`px-4 py-2 rounded-xl border font-sans text-xs transition-all duration-300 ${
                              selectedTime === t
                                ? 'bg-brand-dark text-brand-base border-brand-dark shadow-sm'
                                : 'bg-brand-base text-brand-dark/70 border-brand-sand hover:border-brand-accent/50'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* SUBMIT BUTTON */}
                    <button
                      onClick={() => setIsBooked(true)}
                      className="w-full mt-4 bg-brand-accent hover:bg-brand-accent-light text-white font-sans text-xs uppercase tracking-wider font-bold py-4 rounded-xl shadow-lg shadow-brand-accent/20 transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Request Booking for {selectedDate} at {selectedTime}</span>
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="booking-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center py-8 space-y-6 flex flex-col items-center justify-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.2, 1] }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                    >
                      <CheckCircle className="w-16 h-16 text-brand-accent" />
                    </motion.div>
                    
                    <div className="space-y-2">
                      <h4 className="font-serif text-2xl font-semibold text-brand-dark">Booking Request Sent</h4>
                      <p className="font-sans text-sm text-brand-dark/60 max-w-sm mx-auto leading-relaxed">
                        We've held your spot at <b>{studio}</b> on <b>{selectedDate}</b> at <b>{selectedTime}</b>. A vision curator will message you shortly.
                      </p>
                    </div>

                    <div className="bg-brand-base p-4 rounded-2xl border border-brand-sand/50 inline-block text-left text-xs font-sans space-y-1.5 shadow-sm">
                      <p className="text-brand-dark/45 font-bold uppercase tracking-wider text-[9px]">Consultation details</p>
                      <p className="text-brand-dark">✔️ 45-Minute Precise Wavefront Exam</p>
                      <p className="text-brand-dark">✔️ Custom Axis Mapping</p>
                      <p className="text-brand-dark">✔️ Personalized Frame Fitting & Consultation</p>
                    </div>

                    <button
                      onClick={() => setIsBooked(false)}
                      className="text-brand-accent hover:text-brand-accent-light text-xs font-sans uppercase tracking-wider font-bold underline"
                    >
                      Change Date/Time
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
