import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import Reveal from './motion/Reveal';
import SplitText from './motion/SplitText';

gsap.registerPlugin(ScrollTrigger);

const timelineEvents = [
  { year: '1972', title: 'Z Series Born', desc: 'The original Kawasaki Z1 — the "King of the Road" — sets the benchmark for superbikes.', img: '/images/z900/feat-sugomi.jpg' },
  { year: '2003', title: 'Z1000 Revival', desc: 'Kawasaki revives the Z nameplate with the iconic Z1000 streetfighter design language.', img: '/images/z900/action-4.jpg' },
  { year: '2017', title: 'Z900 Launch', desc: 'The Z900 debuts with a 948cc In-Line Four engine and trellis frame, redefining the middleweight naked segment.', img: '/images/z900/feat-engine.jpg' },
  { year: '2020', title: 'Performance Boost', desc: 'Updated suspension, sharper Sugomi bodywork, and revised electronics for a sharper ride.', img: '/images/z900/action-2.jpg' },
  { year: '2023', title: 'Z900 RS Edition', desc: 'Retro-modern RS lineage alongside refined rider assistance and traction control.', img: '/images/z900/feat-metal.jpg' },
  { year: '2027', title: 'Z900 Evolved Sugomi', desc: '5" IPS TFT with Rideology turn-by-turn navigation & voice command, Electronic Cruise Control, IMU support, radial-mount 4-piston calipers, and Dunlop Q5A tyres.', img: '/images/z900/studio-rf.jpg' },
];

const Timeline = () => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.tl-item',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const active = timelineEvents[activeIndex];
  const progress = ((activeIndex + 0.5) / timelineEvents.length) * 100;
  const isLast = activeIndex === timelineEvents.length - 1;

  const goPrev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const goNext = () => setActiveIndex((i) => Math.min(timelineEvents.length - 1, i + 1));

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className="section-shell relative overflow-hidden"
      style={{ background: '#050506' }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none grid-bg-subtle"
        style={{ opacity: 0.6 }}
      />

      <div className="container-x relative">
        {/* Header */}
        <div className="section-head">
          <div>
            <Reveal className="section-tag" delay={0}>
              <span className="tag-index">06</span> Heritage
            </Reveal>
            <SplitText as="h2" className="section-title" delay={0.1} stagger={0.06}>
              A LEGACY OF <span className="gradient-text">POWER</span>
            </SplitText>
          </div>
          <Reveal as="p" className="section-lead" delay={0.3}>
            From the 1972 Z1 — the King of the Road — to today&apos;s 948cc Z900, every
            generation of the Z line has pushed the naked streetbike forward.
          </Reveal>
        </div>

        {/* Active milestone panel (desktop) */}
        <div className="panel hidden md:grid md:grid-cols-2 overflow-hidden">
          <div
            className="flex flex-col justify-center"
            style={{ padding: 'clamp(1.75rem, 3vw, 3rem)' }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <div
                  className="flex items-center justify-between"
                  style={{ gap: '1.5rem', marginBottom: '1.25rem' }}
                >
                  <span
                    className="tech-label"
                    style={{ color: 'rgba(255,255,255,0.34)' }}
                  >
                    Milestone {String(activeIndex + 1).padStart(2, '0')} / {String(timelineEvents.length).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden="true"
                    style={{ display: 'block', width: '2.5rem', height: '1px', background: 'rgba(120,190,32,0.5)', flexShrink: 0 }}
                  />
                </div>

                <div
                  className="font-display gradient-text"
                  style={{
                    fontSize: 'clamp(3.25rem, 7vw, 5.5rem)',
                    lineHeight: 0.9,
                    letterSpacing: '0.02em',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {active.year}
                </div>

                <h3
                  className="font-display"
                  style={{
                    fontSize: 'clamp(1.6rem, 2.6vw, 2.4rem)',
                    lineHeight: 1,
                    letterSpacing: '0.03em',
                    textTransform: 'uppercase',
                    color: '#F4F5F2',
                    marginTop: '0.85rem',
                  }}
                >
                  {active.title}
                </h3>

                <p className="body-copy" style={{ marginTop: '1rem' }}>
                  {active.desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className="relative overflow-hidden hidden md:block"
            style={{ borderLeft: '1px solid rgba(255,255,255,0.08)', minHeight: '320px' }}
          >
            <img
              src={active.img}
              alt={active.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
              style={{ filter: 'grayscale(35%) contrast(1.05)' }}
            />
          </div>
        </div>

        {/* Horizontal spine (desktop) */}
        <div className="hidden md:block relative" style={{ marginTop: '3rem' }}>
          <div
            aria-hidden="true"
            className="absolute left-0 right-0"
            style={{ top: '7px', height: '1px', background: 'rgba(255,255,255,0.08)' }}
          />
          <div
            aria-hidden="true"
            className="absolute left-0 transition-all duration-500"
            style={{
              top: '7px',
              height: '1px',
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #4D8015, #78BE20)',
            }}
          />

          <div className="grid grid-cols-6">
            {timelineEvents.map((event, i) => (
              <button
                key={event.year}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-pressed={i === activeIndex}
                aria-label={`Show milestone ${event.year} — ${event.title}`}
                className="tl-item relative flex flex-col items-center cursor-none"
                style={{
                  padding: '0 0.4rem 0.5rem',
                  background: 'transparent',
                  border: 'none',
                }}
              >
                <span
                  aria-hidden="true"
                  className="relative z-10 rounded-full flex items-center justify-center"
                  style={{
                    width: '14px',
                    height: '14px',
                    background: i <= activeIndex ? '#78BE20' : '#16171A',
                    border: i === activeIndex ? '2px solid #B6FF3C' : '1px solid rgba(255,255,255,0.16)',
                    boxShadow: i === activeIndex ? '0 0 12px rgba(120,190,32,0.4)' : 'none',
                    transition: 'background-color 0.35s ease, border-color 0.35s ease',
                  }}
                />
                <span
                  className="font-tech"
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    fontVariantNumeric: 'tabular-nums',
                    marginTop: '0.75rem',
                    color: i === activeIndex ? '#B6FF3C' : 'rgba(255,255,255,0.34)',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {event.year}
                </span>
                <span
                  className="font-body text-center"
                  style={{
                    fontSize: '0.68rem',
                    lineHeight: 1.4,
                    marginTop: '0.35rem',
                    color: i === activeIndex ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.28)',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {event.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Stacked list (mobile) */}
        <ul className="md:hidden" style={{ listStyle: 'none' }}>
          {timelineEvents.map((event, i) => (
            <li key={event.year} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-pressed={i === activeIndex}
                className="tl-item w-full text-left flex cursor-none"
                style={{
                  gap: '1rem',
                  padding: '1.25rem 1rem',
                  background: i === activeIndex ? 'rgba(120,190,32,0.045)' : 'transparent',
                  border: 'none',
                  borderLeft: i === activeIndex ? '2px solid #78BE20' : '2px solid transparent',
                  transition: 'background-color 0.35s ease, border-color 0.35s ease',
                }}
              >
                <span
                  aria-hidden="true"
                  className="rounded-full flex-shrink-0"
                  style={{
                    display: 'block',
                    width: '8px',
                    height: '8px',
                    marginTop: '0.45rem',
                    background: i <= activeIndex ? '#78BE20' : 'rgba(255,255,255,0.2)',
                  }}
                />
                <span className="flex-1" style={{ minWidth: 0 }}>
                  <span
                    className="block font-tech"
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      letterSpacing: '0.22em',
                      fontVariantNumeric: 'tabular-nums',
                      color: i === activeIndex ? '#B6FF3C' : 'rgba(255,255,255,0.34)',
                    }}
                  >
                    {event.year}
                  </span>
                  <span
                    className="block font-display"
                    style={{
                      fontSize: '1.35rem',
                      letterSpacing: '0.03em',
                      textTransform: 'uppercase',
                      color: '#F4F5F2',
                      marginTop: '0.35rem',
                    }}
                  >
                    {event.title}
                  </span>
                  <span
                    className="block body-copy"
                    style={{
                      fontSize: '0.88rem',
                      marginTop: '0.45rem',
                      color: i === activeIndex ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.5)',
                    }}
                  >
                    {event.desc}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div
          className="flex items-center justify-between md:justify-center"
          style={{ gap: '0.75rem', marginTop: '2.5rem' }}
        >
          <button
            type="button"
            onClick={goPrev}
            disabled={activeIndex === 0}
            aria-label="Previous milestone"
            className="flex items-center cursor-none font-tech"
            style={{
              gap: '0.45rem',
              padding: '0.65rem 1.05rem',
              fontSize: '0.62rem',
              fontWeight: 600,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              background: 'transparent',
              border: '1px solid',
              borderColor: activeIndex === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(120,190,32,0.4)',
              color: activeIndex === 0 ? 'rgba(255,255,255,0.24)' : '#78BE20',
              opacity: activeIndex === 0 ? 0.6 : 1,
              transition: 'border-color 0.3s ease, color 0.3s ease, opacity 0.3s ease',
            }}
          >
            <HiChevronLeft size={14} aria-hidden="true" />
            Prev
          </button>

          <span
            aria-live="polite"
            className="font-tech"
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.25em',
              fontVariantNumeric: 'tabular-nums',
              color: 'rgba(255,255,255,0.34)',
            }}
          >
            {String(activeIndex + 1).padStart(2, '0')} / {String(timelineEvents.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={goNext}
            disabled={isLast}
            aria-label="Next milestone"
            className="flex items-center cursor-none font-tech"
            style={{
              gap: '0.45rem',
              padding: '0.65rem 1.05rem',
              fontSize: '0.62rem',
              fontWeight: 600,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              background: 'transparent',
              border: '1px solid',
              borderColor: isLast ? 'rgba(255,255,255,0.08)' : 'rgba(120,190,32,0.4)',
              color: isLast ? 'rgba(255,255,255,0.24)' : '#78BE20',
              opacity: isLast ? 0.6 : 1,
              transition: 'border-color 0.3s ease, color 0.3s ease, opacity 0.3s ease',
            }}
          >
            Next
            <HiChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
