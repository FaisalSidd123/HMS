import React, { useState, useEffect } from 'react';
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

// Portal Master view
import PortalShell from './portal/PortalShell';

export default function App() {
  const [hash, setHash] = useState(window.location.hash);

  // Sync hash routing
  useEffect(() => {
    const handleHashChange = () => {
      setHash(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Initialize Lenis Smooth inertia scrolling ONLY on marketing landing page
  useEffect(() => {
    if (hash === '#/portal') return;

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

    return () => {
      lenis.destroy();
    };
  }, [hash]);

  const isPortal = hash === '#/portal';

  if (isPortal) {
    return <PortalShell />;
  }

  return (
    <div className="relative min-h-screen selection:bg-brand-accent selection:text-white antialiased bg-brand-base text-brand-dark">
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
