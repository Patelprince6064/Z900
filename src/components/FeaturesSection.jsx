import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  HiLightBulb, HiChip, HiShieldCheck, HiAdjustments,
  HiCog, HiDesktopComputer, HiSwitchVertical,
} from 'react-icons/hi';

const features = [
  {
    icon: HiCog,
    title: 'In-Line Four Engine',
    desc: '948 cc liquid-cooled Inline Four with electronic throttle valves, quick-revving response, and a distinct intake note.',
    tag: 'ENGINE',
    img: '/images/z900/feat-engine.jpg',
  },
  {
    icon: HiDesktopComputer,
    title: '5” TFT Instrumentation',
    desc: 'Glass-bonded 5” all-digital IPS TFT colour display delivers crisp visibility and a high-tech cockpit layout.',
    tag: 'COCKPIT',
    img: '/images/z900/feat-tft.jpg',
  },
  {
    icon: HiChip,
    title: 'Rideology the App',
    desc: 'Turn-by-turn navigation on the instrument panel plus voice command control via Rideology The App Motorcycle.*',
    tag: 'CONNECTIVITY',
    img: '/images/z900/feat-rideology.jpg',
  },
  {
    icon: HiSwitchVertical,
    title: 'KQS Quick Shifter',
    desc: 'Kawasaki Quick Shifter enables clutchless upshifts and downshifts for seamless acceleration and easy deceleration.',
    tag: 'SHIFTING',
    img: '/images/z900/feat-kqs.jpg',
  },
  {
    icon: HiAdjustments,
    title: 'Electronic Cruise Control',
    desc: 'Maintain a set speed with the push of a button, making long highway stretches noticeably more comfortable.',
    tag: 'TOURING',
    img: '/images/z900/feat-cruise.jpg',
  },
  {
    icon: HiShieldCheck,
    title: 'IMU Electronic Support',
    desc: 'IMU-equipped management systems (KCMF, KTRC, Power Modes) add greater precision to cornering and ABS.',
    tag: 'ELECTRONICS',
    img: '/images/z900/feat-sugomi.jpg',
  },
  {
    icon: HiShieldCheck,
    title: 'Radial-Mount Brakes',
    desc: 'Front dual discs paired with new radial-mount 4-piston calipers offer linear brake touch and strong stopping control.',
    tag: 'BRAKING',
    img: '/images/z900/feat-brakes.jpg',
  },
  {
    icon: HiLightBulb,
    title: 'Compact LED Headlights',
    desc: 'Sharper, more compact LED headlights sit inside a sleeker front cowl with signature dark Sugomi eye-shadow trim.',
    tag: 'LIGHTING',
    img: '/images/z900/feat-headlights.jpg',
  },
  {
    icon: HiLightBulb,
    title: '3D LED Taillight',
    desc: 'Light-guiding technology achieves a futuristic 3D rear signature that highlights the Z900’s edgy tail section.',
    tag: 'REAR DESIGN',
    img: '/images/z900/feat-taillight.jpg',
  },
  {
    icon: HiCog,
    title: 'Metal Accents',
    desc: 'Brushed aluminium side shrouds, plated key cylinder surround, and a metal Kawasaki emblem above the single seat.',
    tag: 'FINISH',
    img: '/images/z900/feat-metal.jpg',
  },
  {
    icon: HiAdjustments,
    title: 'Light, Agile Handling',
    desc: 'Lightweight trellis frame chassis with revised suspension settings delivers sharper sport-riding confidence.',
    tag: 'CHASSIS',
    img: '/images/z900/feat-handling.jpg',
  },
  {
    icon: HiSwitchVertical,
    title: 'Dunlop Sportmax Q5A',
    desc: 'Latest Dunlop Sportmax Q5A tyre compound delivers a planted, predictable feel when leaning into corners.',
    tag: 'TYRES',
    img: '/images/z900/feat-tyres.jpg',
  },
];

const pad = (n) => String(n).padStart(2, '0');

const FeatureCard = ({ feature, index }) => {
  const cardRef = useRef(null);
  const iconRef = useRef(null);
  const Icon = feature.icon;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 40, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          delay: (index % 4) * 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [index]);

  const handleMouseEnter = () => {
    gsap.to(cardRef.current, {
      y: -6,
      scale: 1.01,
      duration: 0.4,
      ease: 'power2.out',
    });
    gsap.to(iconRef.current, {
      scale: 1.08,
      rotation: 4,
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      scale: 1,
      duration: 0.4,
      ease: 'power2.out',
    });
    gsap.to(iconRef.current, {
      scale: 1,
      rotation: 0,
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  return (
    <div
      ref={cardRef}
      className="feature-card panel group relative overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        padding: '2rem',
        transition:
          'border-color 0.45s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Base hairline + lime fill on hover */}
      <div
        className="absolute top-0 left-0 h-px w-full"
        style={{ background: 'rgba(255,255,255,0.08)' }}
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
        style={{
          background: 'linear-gradient(90deg, #78BE20, #B6FF3C)',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        aria-hidden="true"
      />

      {/* Indexed tag + icon */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="tech-label">
          <span style={{ color: 'rgba(255,255,255,0.34)', fontVariantNumeric: 'tabular-nums' }}>
            {pad(index + 1)}
          </span>
          {' — '}
          {feature.tag}
        </div>
        <div
          ref={iconRef}
          className="inline-flex h-8 w-8 items-center justify-center border border-hairline text-lime"
          aria-hidden="true"
        >
          <Icon size={16} />
        </div>
      </div>

      {/* Feature photo */}
      <div className="mb-5 aspect-[16/10] overflow-hidden border border-hairline bg-bg-deep">
        <img
          src={feature.img}
          alt={feature.title}
          loading="lazy"
          className="h-full w-full object-cover grayscale-[25%] transition-all duration-500 group-hover:scale-[1.04] group-hover:grayscale-0"
        />
      </div>

      {/* Title */}
      <h3
        className="font-body font-semibold text-ink mb-2"
        style={{ fontSize: '1.05rem', lineHeight: 1.4 }}
      >
        {feature.title}
      </h3>

      {/* Description */}
      <p className="body-copy">{feature.desc}</p>

      {/* Hover affordance */}
      <div
        className="mt-5 flex items-center gap-2 opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all duration-300 text-lime"
        style={{
          fontFamily: 'var(--font-tech)',
          fontSize: '0.62rem',
          fontWeight: 600,
          letterSpacing: '0.24em',
          textTransform: 'uppercase',
        }}
        aria-hidden="true"
      >
        <span>Learn more</span>
        <span>→</span>
      </div>
    </div>
  );
};

const FeaturesSection = () => {
  const titleRef = useRef(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="features" className="relative section-shell overflow-hidden bg-bg">
      {/* Diagonal accent stripes */}
      <div className="absolute inset-0 pointer-events-none stripes-accent" aria-hidden="true" />

      <div className="container-x relative">
        {/* Header — 03 / Technology */}
        <div ref={titleRef} className="section-head">
          <div>
            <div className="section-tag">
              <span className="tag-index">03</span> Technology
            </div>
            <h2 className="section-title">
              ENGINEERED TO <span className="gradient-text">DOMINATE</span>
            </h2>
          </div>
          <p className="section-lead">
            2027 Sugomi engineering — refined styling, metal accents, IMU-assisted electronics,
            5” TFT connectivity, and radial-mount braking.
          </p>
        </div>

        {/* Features grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px"
          style={{ background: 'rgba(255,255,255,0.08)' }}
        >
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
