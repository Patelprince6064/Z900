import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Reveal from './motion/Reveal';
import SplitText from './motion/SplitText';

const pad = (n) => String(n).padStart(2, '0');

const scenes = [
  {
    id: 'sugomi',
    label: 'SUGOMI',
    title: 'EVOLVED SUGOMI',
    sub: 'The most evolved iteration of Sugomi — matching radical streetfighter attitude with premium features and an unmistakable silhouette.',
    bg: '/images/z900/studio-rf.jpg',
    accent: 'rgba(120,190,32,0.10)',
    side: 'left',
  },
  {
    id: 'engine',
    label: 'IN-LINE FOUR',
    title: '948CC ROAR',
    sub: 'Liquid-cooled 948cc In-Line Four with electronic throttle valves — crisp response, a strong mid-range hit, and a distinct intake note.',
    bg: '/images/z900/feat-engine.jpg',
    accent: 'rgba(120,190,32,0.08)',
    side: 'right',
  },
  {
    id: 'styling',
    label: 'DESIGN',
    title: 'SHARP & EDGY',
    sub: 'Close-fitting bodywork, brushed aluminium side shrouds, and compact LED headlights framed in signature dark Sugomi trim.',
    bg: '/images/z900/feat-headlights.jpg',
    accent: 'rgba(120,190,32,0.07)',
    side: 'left',
  },
  {
    id: 'handling',
    label: 'AGILITY',
    title: 'LIGHT & AGILE',
    sub: 'Lightweight trellis frame, revised suspension settings, radial-mount 4-piston calipers, and Dunlop Sportmax Q5A tyres.',
    bg: '/images/z900/action-1.jpg',
    accent: 'rgba(120,190,32,0.09)',
    side: 'right',
  },
  {
    id: 'cockpit',
    label: 'COCKPIT',
    title: 'CONNECTED CONTROL',
    sub: '5-inch glass-bonded IPS TFT instrumentation with Rideology turn-by-turn navigation, voice command, and electronic cruise control.',
    bg: '/images/z900/feat-tft.jpg',
    accent: 'rgba(120,190,32,0.08)',
    side: 'left',
  },
  {
    id: 'challenger',
    label: '2027 EDITION',
    title: 'CHALLENGER SPIRIT',
    sub: 'Finished in Ebony / Metallic Carbon Gray with the Indian single-seat layout — built to assault the senses on every ride.',
    bg: '/images/z900/action-3.jpg',
    accent: 'rgba(120,190,32,0.06)',
    side: 'right',
  },
];

const StoryScene = ({ scene, index, total }) => {
  const sceneRef = useRef(null);
  const imgRef = useRef(null);
  const lineRef = useRef(null);
  const tagRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);

  const isLeft = scene.side === 'left';

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      // Background parallax (scrubbed)
      gsap.fromTo(
        imgRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      // Chapter content reveal
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 70%',
          end: 'top 20%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: 'power3.out' }
      );

      tl.fromTo(
        tagRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=0.45'
      );

      tl.fromTo(
        titleRef.current,
        { y: 40, opacity: 0, clipPath: 'inset(100% 0 0 0)' },
        { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 0.9, ease: 'power4.out' },
        '-=0.4'
      );

      tl.fromTo(
        subRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const scrim = isLeft
    ? 'linear-gradient(90deg, rgba(5,5,6,0.94) 0%, rgba(5,5,6,0.72) 45%, rgba(5,5,6,0.38) 100%)'
    : 'linear-gradient(270deg, rgba(5,5,6,0.94) 0%, rgba(5,5,6,0.72) 45%, rgba(5,5,6,0.38) 100%)';

  return (
    <div
      ref={sceneRef}
      className="relative flex items-center overflow-hidden"
      style={{ minHeight: '100svh' }}
    >
      {/* Background image + scrims */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={imgRef}
          src={scene.bg}
          alt={`Z900 story chapter ${pad(index + 1)} — ${scene.label}`}
          className="absolute left-0 w-full object-cover"
          style={{ height: '120%', top: '-10%' }}
          loading="lazy"
        />
        <div className="absolute inset-0" style={{ background: scrim }} aria-hidden="true" />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at ${isLeft ? '18%' : '82%'} 50%, ${scene.accent}, transparent 70%)`,
          }}
          aria-hidden="true"
        />
      </div>

      {/* Ghost chapter number */}
      <div
        className="font-display select-none pointer-events-none absolute"
        style={{
          fontSize: 'clamp(10rem, 24vw, 21rem)',
          lineHeight: 1,
          color: 'rgba(255,255,255,0.03)',
          bottom: '-2rem',
          right: isLeft ? 'auto' : '-1rem',
          left: isLeft ? '-1rem' : 'auto',
        }}
        aria-hidden="true"
      >
        {pad(index + 1)}
      </div>

      {/* Chapter progress rail */}
      <div
        className="hidden md:flex flex-col items-center gap-2 absolute top-1/2 -translate-y-1/2 z-10"
        style={{ [isLeft ? 'right' : 'left']: '1.75rem' }}
        aria-hidden="true"
      >
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            style={{
              display: 'block',
              width: i === index ? '2px' : '1px',
              height: i === index ? '32px' : '16px',
              background:
                i === index
                  ? 'linear-gradient(180deg, #B6FF3C, #78BE20)'
                  : 'rgba(255,255,255,0.18)',
              transition: 'all 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        ))}
        <span
          className="tech-label"
          style={{ color: 'rgba(255,255,255,0.34)', fontSize: '0.58rem', marginTop: '0.35rem' }}
        >
          {pad(index + 1)}
        </span>
      </div>

      {/* Scene content */}
      <div
        className="relative z-10 w-full container-x"
        style={{ paddingTop: '6.5rem', paddingBottom: '4.5rem' }}
      >
        <div
          className={`max-w-xl ${isLeft ? '' : 'ml-auto'}`}
          style={{ textAlign: isLeft ? 'left' : 'right' }}
        >
          {/* Lime hairline */}
          <div
            ref={lineRef}
            className="mb-5"
            style={{
              height: '1px',
              width: '4.5rem',
              background: 'linear-gradient(90deg, #B6FF3C, #78BE20)',
              transformOrigin: isLeft ? 'left' : 'right',
              marginLeft: isLeft ? 0 : 'auto',
            }}
            aria-hidden="true"
          />

          {/* Chapter marker */}
          <div
            ref={tagRef}
            className="tech-label flex items-center gap-3"
            style={{ justifyContent: isLeft ? 'flex-start' : 'flex-end' }}
          >
            <span style={{ color: 'rgba(255,255,255,0.34)', fontVariantNumeric: 'tabular-nums' }}>
              {pad(index + 1)} / {pad(total)}
            </span>
            <span>{scene.label}</span>
          </div>

          <h2
            ref={titleRef}
            className="display"
            style={{
              marginTop: '0.85rem',
              fontSize: 'clamp(2.75rem, 6vw, 5.5rem)',
              color: '#F4F5F2',
              textShadow: '0 2px 28px rgba(5,5,6,0.6)',
            }}
          >
            {scene.title}
          </h2>

          <p
            ref={subRef}
            className="body-copy"
            style={{ marginTop: '0.9rem', maxWidth: '32rem', marginLeft: isLeft ? 0 : 'auto' }}
          >
            {scene.sub}
          </p>
        </div>
      </div>

      {/* Bottom fade into page background */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ height: '120px', background: 'linear-gradient(to top, #050506, transparent)' }}
        aria-hidden="true"
      />
    </div>
  );
};

const StoryScroll = () => {
  return (
    <section id="story" className="relative bg-bg">
      {/* Section intro — 01 / The Story */}
      <div className="container-x" style={{ paddingTop: 'var(--section-y)', paddingBottom: '3rem' }}>
        <div className="section-head">
          <div>
            <Reveal className="section-tag" delay={0}>
              <span className="tag-index">01</span> The Story
            </Reveal>
            <SplitText as="h2" className="section-title" delay={0.1} stagger={0.06}>
              STORY OF <span className="gradient-text">A BEAST</span>
            </SplitText>
          </div>
          <Reveal as="p" className="section-lead" delay={0.3}>
            The most evolved iteration of Sugomi — six chapters covering the 2027 Z900&apos;s
            948cc In-Line Four, sharp styling, and connected cockpit.
          </Reveal>
        </div>
      </div>

      {/* Cinematic chapters */}
      {scenes.map((scene, i) => (
        <StoryScene key={scene.id} scene={scene} index={i} total={scenes.length} />
      ))}
    </section>
  );
};

export default StoryScroll;
