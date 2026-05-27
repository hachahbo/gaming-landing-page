import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import DotMatrixCanvas from './sections/DotMatrixCanvas';
import Header from './sections/Header';
import Hero from './sections/Hero';
import BundleShowcase from './sections/BundleShowcase';
import Arsenal from './sections/Arsenal';
import Offer from './sections/Offer';
import FinalCTA from './sections/FinalCTA';
import Footer from './sections/Footer';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <>
      <DotMatrixCanvas />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Header lenisRef={lenisRef} />
        <main>
          <Hero lenisRef={lenisRef} />
          <BundleShowcase />
          <Arsenal />
          <Offer lenisRef={lenisRef} />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </>
  );
}
