import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const Loader = ({ onComplete }) => {
  const loaderRef = useRef(null);
  const progressRef = useRef(null);
  const percentRef = useRef(null);
  const logoRef = useRef(null);
  const glowRef = useRef(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(loaderRef.current, {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.inOut',
            onComplete,
          });
        },
      });

      // Lockup in
      tl.fromTo(
        logoRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }
      );

      // Soft radial accent
      tl.fromTo(
        glowRef.current,
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' },
        '-=0.6'
      );

      // Progress line + percentage counter
      const counter = { value: 0 };
      tl.to(counter, {
        value: 100,
        duration: 2,
        ease: 'power1.inOut',
        onUpdate: () => {
          const v = Math.round(counter.value);
          setPercent(v);
          if (progressRef.current) {
            progressRef.current.style.width = `${v}%`;
          }
        },
      }, '-=0.4');
    }, loaderRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={loaderRef} id="loader" className="overflow-hidden">
      {/* Soft radial accent behind the lockup */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute"
        style={{
          width: '34rem',
          height: '34rem',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -60%)',
          background:
            'radial-gradient(circle, rgba(120,190,32,0.10) 0%, rgba(120,190,32,0.03) 35%, transparent 68%)',
        }}
      />

      {/* Lockup + progress */}
      <div ref={logoRef} className="relative z-10 flex w-full flex-col items-center px-6">
        <div className="flex flex-col items-center gap-3">
          <span className="font-tech text-[0.62rem] font-semibold uppercase tracking-[0.5em] text-faint">
            Kawasaki
          </span>
          <div
            className="display text-ink"
            style={{ fontSize: 'clamp(3rem, 9vw, 4.5rem)', letterSpacing: '0.06em' }}
          >
            Z<span className="text-lime">900</span>
          </div>
        </div>

        <div className="mt-10 w-60">
          <div className="h-[2px] w-full overflow-hidden bg-white/10">
            <div
              ref={progressRef}
              className="h-full w-0"
              style={{ background: 'linear-gradient(90deg, #4D8015, #78BE20, #B6FF3C)' }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between font-tech text-[0.6rem] font-semibold uppercase tracking-[0.3em]">
            <span className="text-faint">Loading</span>
            <span
              ref={percentRef}
              className="text-lime"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {String(percent).padStart(2, '0')}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;
