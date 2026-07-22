import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import LensDiagram from './components/LensDiagram';
import ProductGallery from './components/ProductGallery';
import HealthMarquee from './components/HealthMarquee';
import Testimonials from './components/Testimonials';
import BookingTryOn from './components/BookingTryOn';
import StoreLocator from './components/StoreLocator';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  // Initialize Lenis Smooth inertia scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Sync scroll-linked animations if needed, Lenis automatically triggers document scroll events
    // that standard Framer Motion useScroll listens to.
    
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-brand-accent selection:text-white antialiased">
      {/* Editorial Grain Overlay */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navbar />

      {/* Page Sections */}
      <main>
        {/* 1. Hero living slider */}
        <Hero />

        {/* 2. Editorial Mission Pull Quote */}
        <Mission />

        {/* 3. Lens Technology Interactive Diagram */}
        <LensDiagram />

        {/* 4. Product Gallery with 3D Card Tilt */}
        <ProductGallery />

        {/* 5. Infinite Health tips with expandable rationale and micro exercises */}
        <HealthMarquee />

        {/* 6. Staggered Audio-style Testimonials */}
        <Testimonials />

        {/* 7. AR Simulator and booking form widget */}
        <BookingTryOn />

        {/* 8. Showroom locator interactive map */}
        <StoreLocator />

        {/* 9. Vision journal newsletter with scroll counter statistics */}
        <Newsletter />
      </main>

      {/* 10. Large Watermark footer */}
      <Footer />
    </div>
  );
}
