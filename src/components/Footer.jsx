import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { HiArrowUp } from 'react-icons/hi';
import Reveal from './motion/Reveal';
import {
  FaInstagram, FaYoutube, FaTwitter, FaFacebook, FaLinkedin,
} from 'react-icons/fa';

const socialLinks = [
  { Icon: FaInstagram, href: '#', label: 'Instagram' },
  { Icon: FaYoutube, href: '#', label: 'YouTube' },
  { Icon: FaTwitter, href: '#', label: 'Twitter' },
  { Icon: FaFacebook, href: '#', label: 'Facebook' },
  { Icon: FaLinkedin, href: '#', label: 'LinkedIn' },
];

const footerLinks = {
  'Z900': ['Overview', 'Specifications', 'Gallery', 'Z900 RS'],
  'Kawasaki': ['About Us', 'Heritage', 'Motorsport', 'Technology', 'Careers'],
  'Support': ['Owner Manual', 'Service Centers', 'Parts & Accessories', 'Warranty', 'Contact'],
  'Community': ['Rider Club', 'Events', 'Track Days', 'Z Series Club', 'Newsletter'],
};

const Footer = () => {
  const logoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        logoRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: logoRef.current,
            start: 'top 92%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-bg">
      {/* Blueprint grid texture */}
      <div className="grid-bg-subtle pointer-events-none absolute inset-0 opacity-70" />

      {/* Oversized wordmark — ~2% opacity */}
      <div
        ref={logoRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
      >
        <span
          className="font-display text-white"
          style={{
            fontSize: 'clamp(8rem, 20vw, 22rem)',
            opacity: 0.02,
            letterSpacing: '0.05em',
          }}
        >
          KAWASAKI
        </span>
      </div>

      <div className="container-x relative z-10">
        {/* Top bar — brand + social */}
        <div className="flex flex-col gap-10 border-b border-white/10 py-14 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center border border-lime/40 bg-lime/[0.07]"
                style={{ clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)' }}
              >
                <span className="font-display text-[1.25rem] leading-none text-lime">K</span>
              </span>
              <span className="flex flex-col gap-[3px] leading-none">
                <span className="font-tech text-[0.52rem] font-semibold uppercase tracking-[0.42em] text-faint">
                  Kawasaki
                </span>
                <span className="font-display text-[1.6rem] tracking-[0.08em] text-ink">
                  Z<span className="text-lime">900</span>
                </span>
              </span>
            </div>
            <Reveal as="p" className="body-copy mt-5 max-w-xs" delay={0.15}>
              The ultimate expression of Kawasaki's engineering philosophy — Raw, Pure, Aggressive.
            </Reveal>
          </div>

          {/* Social */}
          <div className="flex flex-col items-start gap-4 md:items-end">
            <span className="font-tech text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-faint">
              Follow the Beast
            </span>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="group flex h-9 w-9 items-center justify-center border border-white/10 bg-white/[0.03] text-white/40 transition-all duration-300 hover:border-lime/50 hover:bg-lime/10 hover:text-lime"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-10 border-b border-white/10 py-14 md:grid-cols-4">
          {Object.entries(footerLinks).map(([category, links], i) => (
            <Reveal key={category} delay={i * 0.08} amount={0.4}>
              <h4 className="tech-label mb-5">{category}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="animated-underline inline-block text-[0.85rem] font-light text-faint transition-colors duration-300 hover:text-ink"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Legal bar */}
        <div className="flex flex-col items-start gap-5 py-7 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-[0.72rem] leading-relaxed text-faint">
            © 2027 Kawasaki Heavy Industries. Z900 is a trademark of Kawasaki Motors Ltd. *Indian
            2027 Z900 specification (single seat, ₹9,99,000 ex-showroom).
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map((text) => (
              <a
                key={text}
                href="#"
                className="font-tech text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-faint transition-colors duration-300 hover:text-ink"
              >
                {text}
              </a>
            ))}

            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 border border-white/10 bg-white/[0.03] px-4 py-2.5 font-tech text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-faint transition-all duration-300 hover:border-lime/50 hover:bg-lime/10 hover:text-lime"
              style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
            >
              <HiArrowUp
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
