import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HiArrowRight, HiVolumeUp, HiVolumeOff } from 'react-icons/hi';

const HeroSection = () => {
  const [isMuted, setIsMuted] = useState(false);
  const sectionRef = useRef(null);
  const overlayRef = useRef(null);
  const kickerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const statsRef = useRef(null);
  const ctaRef = useRef(null);
  const videoRef = useRef(null);
  const particleContainerRef = useRef(null);

  // Toggle mute — update the video element directly to avoid re-render lag
  const handleToggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const video = videoRef.current;

    // Start with sound on; fall back to muted if the browser blocks audio autoplay
    if (video) {
      video.muted = false;
      video.volume = 1;
      video.play().catch(() => {
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});
      });
    }

    // Floating lime particles — throttled to reduce CPU load
    const container = particleContainerRef.current;
    const MAX_PARTICLES = 20;
    const createParticle = () => {
      if (!container) return;
      if (container.childElementCount >= MAX_PARTICLES) return;
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.cssText = `
        width: ${Math.random() * 3 + 1}px;
        height: ${Math.random() * 3 + 1}px;
        background: rgba(120, 190, 32, ${Math.random() * 0.5 + 0.2});
        left: ${Math.random() * 100}%;
        bottom: ${Math.random() * 30}%;
        box-shadow: 0 0 4px rgba(120,190,32,0.4);
      `;
      container.appendChild(particle);
      gsap.to(particle, {
        y: -(Math.random() * 200 + 80),
        x: (Math.random() - 0.5) * 60,
        opacity: 0,
        duration: Math.random() * 3 + 2,
        ease: 'power1.out',
        onComplete: () => particle.remove(),
      });
    };
    const interval = setInterval(createParticle, 600);

    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const chars = titleRef.current.querySelectorAll('.char');

      // Entrance timeline — kicker → split title → tagline → stats → CTAs
      const tl = gsap.timeline({ delay: 0.5 });
      tl.fromTo(
        kickerRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }
      );
      tl.fromTo(
        chars,
        { y: 120, opacity: 0, rotateX: -90 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.04, ease: 'power4.out' },
        0.15
      );
      tl.fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      );
      tl.fromTo(
        statsRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      );
      tl.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.45'
      );

      // Overlay darkens on scroll (opacity-only — compositor thread, no layout)
      gsap.to(overlayRef.current, {
        opacity: 0.95,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'center top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => {
      clearInterval(interval);
      ctx.revert();
    };
  }, []);

  // Split text into chars
  const titleText = 'AWAKEN THE BEAST';
  const chars = titleText.split('').map((char, i) => (
    <span
      key={i}
      className="char inline-block"
      style={{ willChange: 'transform', transformStyle: 'preserve-3d' }}
    >
      {char === ' ' ? '\u00A0' : char}
    </span>
  ));

  const stats = [
    ['948cc', 'In-Line Four'],
    ['124 PS', 'Max Power'],
    ['98.6 Nm', 'Max Torque'],
  ];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: '100vh' }}
    >
      {/* Video background — your Z900 footage, bike photo as poster frame */}
      <div
        className="absolute inset-0"
        style={{
          willChange: 'transform',
          transform: 'translate3d(0,0,0)',
        }}
      >
        <video
          ref={videoRef}
          className="video-bg"
          autoPlay
          loop
          playsInline
          preload="auto"
          poster="/images/z900/studio-rf.jpg"
          style={{
            transform: 'translate3d(0,0,0)',
            backfaceVisibility: 'hidden',
          }}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Dark Overlay */}
      <div ref={overlayRef} className="dark-overlay" style={{ opacity: 0.55 }} />

      {/* Hairline at section base */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(120,190,32,0.55), transparent)' }}
      />
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: '250px',
          background: 'linear-gradient(to top, rgba(5,5,6,0.95) 0%, transparent 100%)',
        }}
      />

      {/* Particles */}
      <div ref={particleContainerRef} className="pointer-events-none absolute inset-0 overflow-hidden" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container-x w-full pt-24 sm:pt-28">
          <div className="max-w-[44rem]">
            {/* Kicker — lime hairline + tech label */}
            <div ref={kickerRef} className="section-tag">
              Z Series // 2027 · ₹9,99,000*
            </div>

            {/* Main Title */}
            <div
              ref={titleRef}
              className="overflow-clip"
              style={{ perspective: '1000px', perspectiveOrigin: 'center' }}
            >
              <h1
                className="display select-none text-ink"
                style={{ fontSize: 'clamp(3rem, 11vw, 9.5rem)', letterSpacing: '0.03em' }}
              >
                {chars}
              </h1>
            </div>

            {/* Tagline */}
            <div ref={subtitleRef} className="mt-5 overflow-clip">
              <p
                className="font-body text-[0.7rem] font-light uppercase tracking-[0.28em] text-smoke sm:text-[0.78rem]"
              >
                Evolved Sugomi Supernaked · Ebony / Metallic Carbon Gray
              </p>
            </div>

            {/* Stat highlights — tabular numerals, hairline separators */}
            <div
              ref={statsRef}
              className="mt-8 grid max-w-md grid-cols-3 border-t border-white/10 pt-5"
            >
              {stats.map(([value, label], i) => (
                <div
                  key={label}
                  className={i > 0 ? 'border-l border-white/10 pl-4' : 'pr-4'}
                >
                  <div
                    className="font-tech text-[clamp(1.05rem,2.6vw,1.4rem)] font-semibold text-ink"
                    style={{ fontVariantNumeric: 'tabular-nums' }}
                  >
                    {value}
                  </div>
                  <div className="mt-1.5 font-tech text-[0.55rem] font-semibold uppercase tracking-[0.26em] text-faint">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div ref={ctaRef} className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
              <button
                className="btn-primary"
                onClick={() => document.querySelector('#story')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span className="relative z-[1]">Explore</span>
                <HiArrowRight className="relative z-[1]" size={16} />
              </button>
              <a
                href="#specifications"
                onClick={(e) => handleScrollTo(e, '#specifications')}
                className="btn-outline"
              >
                <span className="relative z-[1]">Specifications</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator — quiet, hairline */}
      <div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
        style={{ opacity: 0.65 }}
        aria-hidden="true"
      >
        <span className="font-tech text-[0.58rem] font-semibold uppercase tracking-[0.4em] text-faint">
          Scroll
        </span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/10">
          <span
            className="absolute left-0 top-0 block h-1/2 w-px"
            style={{
              background: 'linear-gradient(to bottom, rgba(120,190,32,0.9), transparent)',
              animation: 'float-up 1.8s ease-in-out infinite',
            }}
          />
        </span>
      </div>

      {/* Sound toggle */}
      <button
        onClick={handleToggleSound}
        aria-label={isMuted ? 'Turn sound on' : 'Turn sound off'}
        aria-pressed={!isMuted}
        className="absolute bottom-6 right-6 z-10 flex items-center gap-2.5 border px-3.5 py-2 backdrop-blur-md transition-colors duration-300 sm:bottom-8 sm:right-8"
        style={{
          fontFamily: 'var(--font-tech)',
          fontSize: '0.58rem',
          fontWeight: 600,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: isMuted ? 'rgba(255,255,255,0.45)' : '#78BE20',
          borderColor: isMuted ? 'rgba(255,255,255,0.12)' : 'rgba(120,190,32,0.45)',
          background: isMuted ? 'rgba(5,5,6,0.45)' : 'rgba(120,190,32,0.08)',
        }}
      >
        {isMuted ? <HiVolumeOff size={15} /> : <HiVolumeUp size={15} />}
        <span>{isMuted ? 'Sound Off' : 'Sound On'}</span>
      </button>

      {/* Side vertical label */}
      <div
        className="absolute left-5 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex"
        style={{ opacity: 0.5 }}
        aria-hidden="true"
      >
        <span
          className="font-tech text-[0.58rem] font-semibold uppercase tracking-[0.4em] text-faint"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          Sugomi · Super Naked · Street Fighter
        </span>
        <span
          className="block w-px"
          style={{
            height: '4rem',
            background: 'linear-gradient(to bottom, rgba(120,190,32,0.7), transparent)',
          }}
        />
      </div>

    </section>
  );
};

export default HeroSection;
