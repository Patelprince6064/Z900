import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Reveal from './motion/Reveal';
import SplitText from './motion/SplitText';

const stats = [
  { value: 124, suffix: 'PS', label: 'Max Power (91.0 kW)' },
  { value: 98.6, suffix: 'Nm', label: 'Max Torque (10.1 kgf·m)' },
  { value: 9500, suffix: 'rpm', label: 'RPM at Peak Power' },
  { value: 213, suffix: 'kg', label: 'Curb Mass' },
  { value: 193, suffix: 'kg', label: 'Est. Dry Weight' },
];

const specStrip = [
  ['948 cm³', 'Displacement'],
  ['In-Line 4', 'Engine Type'],
  ['DOHC 16V', 'Valvetrain'],
  ['6-Speed + KQS', 'Transmission'],
  ['830 mm', 'Seat Height'],
  ['17.0 L', 'Fuel Capacity'],
];

const CountUp = ({ value, trigger }) => {
  const ref = useRef(null);
  const animated = useRef(0);

  useEffect(() => {
    if (!trigger) return;
    gsap.to(animated, {
      current: value,
      duration: 2.5,
      ease: 'power2.out',
      onUpdate: () => {
        if (!ref.current) return;
        ref.current.textContent = Number.isInteger(value)
          ? Math.round(animated.current).toLocaleString()
          : animated.current.toFixed(1);
      },
    });
  }, [trigger, value]);

  return <span ref={ref}>0</span>;
};

const PerformanceSection = () => {
  const sectionRef = useRef(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        onEnter: () => setTriggered(true),
      });

      gsap.fromTo(
        '.perf-stat',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.perf-grid',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="performance"
      className="relative section-shell overflow-hidden bg-bg"
    >
      {/* Blueprint texture */}
      <div className="absolute inset-0 pointer-events-none grid-bg-subtle" aria-hidden="true" />

      <div className="container-x relative">
        {/* Header — 02 / Performance */}
        <div className="section-head">
          <div>
            <Reveal className="section-tag" delay={0}>
              <span className="tag-index">02</span> Performance
            </Reveal>
            <SplitText as="h2" className="section-title" delay={0.1} stagger={0.06}>
              RAW NUMBERS. <span className="gradient-text">REAL POWER.</span>
            </SplitText>
          </div>
          <Reveal as="p" className="section-lead" delay={0.3}>
            124 PS and 98.6 Nm from a 948cc In-Line Four with electronic throttle valves —
            quick-revving character and a strong mid-range hit that pulls cleanly to redline.
          </Reveal>
        </div>

        {/* Stat grid */}
        <div className="perf-grid grid grid-cols-2 lg:grid-cols-5 border-t border-l border-hairline">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`perf-stat flex flex-col justify-center gap-3 md:gap-4 p-5 md:p-7 bg-bg border-r border-b border-hairline ${
                i === stats.length - 1 ? 'col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div
                className="stat-value flex flex-wrap items-baseline gap-x-2"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)' }}
              >
                <span className="whitespace-nowrap">
                  <CountUp value={stat.value} trigger={triggered} />
                  {stat.plus && <span aria-hidden="true">+</span>}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-tech)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--color-lime)',
                  }}
                >
                  {stat.suffix}
                </span>
              </div>

              <div
                className="h-px w-10"
                style={{ background: 'rgba(120,190,32,0.5)' }}
                aria-hidden="true"
              />

              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Secondary spec strip */}
        <div className="panel mt-16 md:mt-20">
          <div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          >
            {specStrip.map(([val, label]) => (
              <div key={label} className="bg-bg-deep px-4 py-5 md:py-6 text-center">
                <div
                  className="font-tech text-ink"
                  style={{ fontSize: '0.95rem', fontWeight: 600, letterSpacing: '0.04em' }}
                >
                  {val}
                </div>
                <div
                  className="tech-label mt-2"
                  style={{ color: 'rgba(255,255,255,0.34)', fontSize: '0.56rem' }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceSection;
