import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import Lenis from 'lenis';
import './index.css';

import CustomCursor from './components/CustomCursor';
import ProgressBar from './components/ProgressBar';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';

import StoryScroll from './components/StoryScroll';
import PerformanceSection from './components/PerformanceSection';
import FeaturesSection from './components/FeaturesSection';
import ImageGallery from './components/ImageGallery';
import Specifications from './components/Specifications';
import Timeline from './components/Timeline';
import Testimonials from './components/Testimonials';
import DealerSection from './components/DealerSection';
import Footer from './components/Footer';
import MarqueeBar from './components/MarqueeBar';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

function App() {
  const [loaded, setLoaded] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove();
    };
  }, []);

  return (
    <>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      <div style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1s ease' }}>
        <CustomCursor />
        <ProgressBar />
        <Navbar />

        <main>
          <HeroSection />
          <MarqueeBar />
          <StoryScroll />
          <PerformanceSection />
          <FeaturesSection />
          <ImageGallery />
          <Specifications />
          <Timeline />
          <Testimonials />
          <DealerSection />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
