import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { HiMenuAlt4, HiX } from 'react-icons/hi';

const navLinks = [
  { label: 'Story', href: '#story' },
  { label: 'Performance', href: '#performance' },
  { label: 'Features', href: '#features' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Specs', href: '#specifications' },
];

const Navbar = () => {
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(null);

  // Scroll state + entrance
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
      );
    }, navRef);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      ctx.revert();
    };
  }, []);

  // Scroll-spy — highlight the section currently under the upper viewport
  useEffect(() => {
    const hrefs = navLinks.map((link) => link.href);
    const spy = () => {
      const probe = window.innerHeight * 0.4;
      let current = null;
      for (const href of hrefs) {
        const el = document.querySelector(href);
        if (el && el.getBoundingClientRect().top <= probe) current = href;
      }
      setActiveHref(current);
    };
    spy();
    window.addEventListener('scroll', spy, { passive: true });
    return () => window.removeEventListener('scroll', spy);
  }, []);

  // Staggered mobile panel reveal + escape-to-close
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.mobile-link',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out', delay: 0.12 }
      );
      gsap.fromTo(
        '.mobile-cta',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.42 }
      );
    }, menuRef);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      ctx.revert();
    };
  }, [mobileOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-[rgba(5,5,6,0.88)] backdrop-blur-xl py-3'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="container-x grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* Logo lockup */}
        <a
          href="#hero"
          aria-label="Kawasaki Z900 — back to top"
          className="group flex items-center gap-3 justify-self-start"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center border border-lime/40 bg-lime/[0.07] transition-colors duration-300 group-hover:border-lime"
            style={{ clipPath: 'polygon(9px 0%, 100% 0%, calc(100% - 9px) 100%, 0% 100%)' }}
          >
            <span className="font-display text-[1.15rem] leading-none text-lime">K</span>
          </span>
          <span className="flex flex-col gap-[3px] leading-none">
            <span className="font-tech text-[0.52rem] font-semibold uppercase tracking-[0.42em] text-faint">
              Kawasaki
            </span>
            <span className="font-display text-[1.35rem] tracking-[0.08em] text-ink">
              Z<span className="text-lime">900</span>
            </span>
          </span>
        </a>

        {/* Desktop Nav — dead-centered by the grid, lime bar slides between active links */}
        <div className="hidden items-center gap-7 md:flex justify-self-center">
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'true' : undefined}
                className={`relative font-tech text-[0.66rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                  isActive ? 'text-ink' : 'text-smoke hover:text-ink'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    aria-hidden="true"
                    className="absolute -bottom-2.5 left-0 right-0 h-[2px]"
                    style={{ background: 'linear-gradient(90deg, #B6FF3C, #78BE20)' }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* CTA + mobile menu button */}
        <div className="flex items-center justify-end gap-4 col-start-3 md:col-start-auto">
          <a
            href="#dealers"
            onClick={(e) => handleNavClick(e, '#dealers')}
            className="btn-primary hidden py-[0.55rem]! px-[1.15rem]! text-[0.62rem]! md:inline-flex"
            style={{ clipPath: 'polygon(9px 0%, 100% 0%, calc(100% - 9px) 100%, 0% 100%)' }}
          >
            Book Test Ride
          </a>

          {/* Mobile Menu Button */}
          <button
            className="-mr-2 p-2 text-ink md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <HiX size={24} /> : <HiMenuAlt4 size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav — wide, blurred panel */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="absolute inset-x-0 top-full flex max-h-[calc(100vh-88px)] flex-col overflow-y-auto border-t border-white/10 bg-[rgba(5,5,6,0.96)] px-6 pb-10 pt-8 backdrop-blur-xl md:hidden"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="mobile-link flex items-center justify-between border-b border-white/[0.07] py-4 font-tech text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-smoke transition-colors duration-300 hover:text-lime"
              >
                {link.label}
                <span aria-hidden="true" className="text-faint">+</span>
              </a>
            ))}
          </nav>
          <a
            href="#dealers"
            onClick={(e) => handleNavClick(e, '#dealers')}
            className="mobile-cta btn-primary mt-8 w-full py-3!"
          >
            Book Test Ride
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
