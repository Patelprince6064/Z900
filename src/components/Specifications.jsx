import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  HiCog,
  HiLightningBolt,
  HiRefresh,
  HiSwitchVertical,
  HiShieldCheck,
  HiScale,
  HiSelector,
  HiBeaker,
  HiFlag,
  HiGlobeAlt,
  HiDownload,
} from 'react-icons/hi';
import Reveal from './motion/Reveal';
import SplitText from './motion/SplitText';

const specs = [
  { label: 'Engine Type', value: '948 cm³ Liquid-Cooled Inline-4', icon: HiCog, highlight: false },
  { label: 'Max Power', value: '91.0 kW {124 PS} @ 9,500 rpm', icon: HiLightningBolt, highlight: true },
  { label: 'Max Torque', value: '98.6 Nm {10.1 kgf·m} @ 7,700 rpm', icon: HiRefresh, highlight: true },
  { label: 'Transmission', value: '6-Speed Return + KQS Shifter', icon: HiSwitchVertical, highlight: false },
  { label: 'Front Brake', value: 'Dual Discs · Radial 4-Piston', icon: HiShieldCheck, highlight: true },
  { label: 'Rear Brake', value: 'Single Disc · Single-Piston + ABS', icon: HiShieldCheck, highlight: false },
  { label: 'Suspension (F)', value: 'Ø 41 mm Inverted Fork (Adj.)', icon: HiFlag, highlight: false },
  { label: 'Suspension (R)', value: 'Horizontal Back-Link Gas Shock', icon: HiFlag, highlight: false },
  { label: 'Curb Mass / Dry', value: '213 kg Curb · 193 kg Est. Dry', icon: HiScale, highlight: false },
  { label: 'Seat Height', value: '830 mm (India Single Seat)', icon: HiSelector, highlight: false },
  { label: 'Fuel Capacity', value: '17.0 Litres (4.8 L/100 km)', icon: HiBeaker, highlight: false },
  { label: 'Tyres (F / R)', value: '120/70 ZR17 · 180/55 ZR17', icon: HiGlobeAlt, highlight: false },
];

const heroStats = [
  { num: 124, unit: 'PS', label: 'Max Power @ 9,500 rpm' },
  { num: 98.6, unit: 'Nm', label: 'Max Torque @ 7,700 rpm' },
  { num: 213, unit: 'KG', label: 'Curb Mass (193 kg Dry)' },
];

const AnimatedCounter = ({ value, trigger }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!trigger) return;
    const numVal = parseFloat(value.replace(/[^\d.]/g, ''));
    if (isNaN(numVal)) return;

    const obj = { n: 0 };
    gsap.to(obj, {
      n: numVal,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => {
        if (ref.current) {
          const display = Number.isInteger(numVal)
            ? Math.round(obj.n).toLocaleString()
            : obj.n.toFixed(1);
          ref.current.textContent = value.replace(/[\d.]+/, display);
        }
      },
    });
  }, [trigger, value]);

  return <span ref={ref}>{value}</span>;
};

const Specifications = () => {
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
        '.spec-card',
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="specifications"
      className="relative section-shell overflow-hidden bg-bg"
    >
      {/* Edge hairlines */}
      <div
        className="absolute left-0 top-0 bottom-0 w-px pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(120,190,32,0.22), transparent)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-px pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(120,190,32,0.22), transparent)',
        }}
        aria-hidden="true"
      />

      <div className="container-x relative">
        {/* Header — 05 / Technical Data */}
        <div className="section-head">
          <div>
            <Reveal className="section-tag" delay={0}>
              <span className="tag-index">05</span> Technical Data
            </Reveal>
            <SplitText as="h2" className="section-title" delay={0.1} stagger={0.06}>
              FULL <span className="gradient-text">SPECIFICATIONS</span>
            </SplitText>
          </div>
          <Reveal as="p" className="section-lead" delay={0.3}>
            2027 Kawasaki Z900 India specification — ₹9,99,000* Ex-Showroom in Ebony / Metallic
            Carbon Gray (Standard, Single Seat).
          </Reveal>
        </div>

        {/* Hero stat row */}
        <div
          className="grid grid-cols-3 border border-hairline mb-16 md:mb-20"
          style={{ background: '#050506' }}
        >
          {heroStats.map((item, i) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center text-center px-2 py-8 md:py-12"
              style={{
                background: '#050506',
                borderLeft:
                  i > 0 ? '1px solid rgba(120,190,32,0.22)' : '1px solid transparent',
              }}
            >
              <div
                className="stat-value"
                style={{ fontSize: 'clamp(2.25rem, 6vw, 4.5rem)' }}
              >
                {triggered ? (
                  <AnimatedCounter value={`${item.num}`} trigger={triggered} />
                ) : (
                  0
                )}
              </div>
              <div className="tech-label mt-2">{item.unit}</div>
              <div className="stat-label mt-2">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Spec grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px border border-hairline"
          style={{ background: 'rgba(255,255,255,0.08)' }}
        >
          {specs.map((spec) => {
            const Icon = spec.icon;
            return (
              <div
                key={spec.label}
                className="spec-card group flex items-center gap-4 p-5"
                style={{
                  background: '#050506',
                  borderLeft: spec.highlight
                    ? '2px solid #78BE20'
                    : '2px solid transparent',
                }}
                onMouseEnter={(e) => {
                  const s = e.currentTarget.style;
                  s.backgroundColor = '#0B0C0D';
                  s.borderLeftColor = spec.highlight
                    ? '#B6FF3C'
                    : 'rgba(120,190,32,0.5)';
                }}
                onMouseLeave={(e) => {
                  const s = e.currentTarget.style;
                  s.backgroundColor = '#050506';
                  s.borderLeftColor = spec.highlight ? '#78BE20' : 'transparent';
                }}
              >
                {/* Icon tile */}
                <div
                  className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-hairline text-lime"
                  aria-hidden="true"
                >
                  <Icon size={18} />
                </div>

                <div className="flex-1 min-w-0">
                  <div
                    className="tech-label"
                    style={{ color: 'rgba(255,255,255,0.34)', fontSize: '0.58rem' }}
                  >
                    {spec.label}
                  </div>
                  <div
                    className="font-body font-medium text-ink truncate"
                    style={{ fontSize: '0.95rem', marginTop: '0.3rem' }}
                  >
                    {spec.value}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Brochure download */}
        <div className="mt-14 flex justify-center">
          <button type="button" className="btn-outline">
            <span className="relative z-10">Download Brochure</span>
            <HiDownload size={16} className="relative z-10" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Specifications;
