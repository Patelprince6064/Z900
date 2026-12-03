import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import Reveal from './motion/Reveal';
import SplitText from './motion/SplitText';

const images = [
  { src: '/images/z900/studio-rf.jpg', alt: '2027 Z900 — Ebony / Metallic Carbon Gray (Front 3/4)', tall: true },
  { src: '/images/z900/action-1.jpg', alt: 'Sugomi Performance — Left Cornering Lean', tall: false },
  { src: '/images/z900/action-2.jpg', alt: 'Light, Agile Handling — Right Apex Sweep', tall: false },
  { src: '/images/z900/studio-rs.jpg', alt: '2027 Z900 — Right Profile (India Single Seat)', tall: false },
  { src: '/images/z900/studio-ls.jpg', alt: '2027 Z900 — Left Profile & Trellis Chassis', tall: false },
  { src: '/images/z900/action-3.jpg', alt: '948cc In-Line Four — Mid-Corner Drive', tall: false },
  { src: '/images/z900/action-4.jpg', alt: 'Radial-Mount 4-Piston Braking Setup', tall: false },
  { src: '/images/z900/action-5.jpg', alt: 'Compact LED Headlights & Sleeker Front Cowl', tall: false },
  { src: '/images/z900/action-6.jpg', alt: 'Refined Sugomi Bodywork & Metal Shrouds', tall: false },
  { src: '/images/z900/action-7.jpg', alt: '3D Light-Guiding LED Taillight Signature', tall: false },
  { src: '/images/z900/action-8.jpg', alt: 'Dunlop Sportmax Q5A Cornering Planted Feel', tall: false },
  { src: '/images/z900/feat-sugomi.jpg', alt: 'Engine-Centred Sugomi Stance', tall: false },
];

const TiltImage = ({ image, index }) => {
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  const [lightPos, setLightPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 40, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          delay: (index % 3) * 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 90%',
          },
        }
      );
    });
    return () => ctx.revert();
  }, [index]);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotX = (y - 0.5) * -6;
    const rotY = (x - 0.5) * 6;

    gsap.to(cardRef.current, {
      rotateX: rotX,
      rotateY: rotY,
      duration: 0.5,
      ease: 'power3.out',
      transformPerspective: 1000,
    });
    gsap.to(imgRef.current, {
      scale: 1.03,
      duration: 0.5,
      ease: 'power3.out',
    });
    setLightPos({ x: x * 100, y: y * 100 });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'power3.out',
    });
    gsap.to(imgRef.current, {
      scale: 1,
      duration: 0.6,
      ease: 'power3.out',
    });
  };

  const total = String(images.length).padStart(2, '0');
  const idx = String(index + 1).padStart(2, '0');
  // First frame spans a 2×2 block on large screens — a wide hero shot
  const isWide = index === 0;

  return (
    <div
      ref={cardRef}
      className={[
        'group relative overflow-hidden border border-hairline bg-bg-deep transition-colors duration-500',
        'hover:border-lime/45',
        isWide ? 'aspect-[4/3] lg:col-span-2 lg:row-span-2 lg:aspect-auto' : 'aspect-[4/3]',
      ].join(' ')}
      style={{ cursor: 'none', transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <img
        ref={imgRef}
        src={image.src}
        alt={image.alt}
        className="h-full w-full object-cover grayscale-[40%] transition-[filter] duration-700 group-hover:grayscale-0"
        loading="lazy"
      />

      {/* Dynamic light reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, rgba(255,255,255,0.07) 0%, transparent 55%)`,
        }}
      />

      {/* Caption */}
      <div
        className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4"
        style={{
          background:
            'linear-gradient(to top, rgba(5,5,6,0.92) 0%, rgba(5,5,6,0.5) 55%, transparent 100%)',
        }}
      >
        <div className="min-w-0">
          <span className="tech-label">
            {idx} / {total}
          </span>
          <p className="body-copy mt-1 truncate" style={{ fontSize: '0.85rem' }}>
            {image.alt}
          </p>
        </div>
      </div>
    </div>
  );
};

const ImageGallery = () => {
  return (
    <section id="gallery" className="section-shell relative bg-bg-deep scroll-mt-24">
      <div className="container-x">
        {/* Section header */}
        <div className="section-head">
          <div>
            <Reveal className="section-tag" delay={0}>
              <span className="tag-index">04</span> Gallery
            </Reveal>
            <SplitText as="h2" className="section-title" delay={0.1} stagger={0.06}>
              VISUAL <span className="gradient-text">STORIES</span>
            </SplitText>
          </div>
          <Reveal as="p" className="section-lead" delay={0.3}>
            Twelve official frames of the 2027 Z900 — studio angles in Ebony / Metallic Carbon Gray,
            action leans, and close-up Sugomi details.
          </Reveal>
        </div>

        {/* Photo grid: 4:3 frames, first one widens into a 2×2 hero block */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {images.map((image, i) => (
            <TiltImage key={i} image={image} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;
