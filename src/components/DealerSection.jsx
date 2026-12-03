import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  HiLocationMarker,
  HiPhone,
  HiMail,
  HiCalendar,
  HiSearch,
  HiStar,
  HiArrowRight,
} from 'react-icons/hi';
import Reveal from './motion/Reveal';
import SplitText from './motion/SplitText';

gsap.registerPlugin(ScrollTrigger);

const dealers = [
  {
    id: 1,
    name: 'Kawasaki Motors Mumbai',
    city: 'Mumbai',
    address: '15, Linking Road, Bandra West, Mumbai - 400050',
    phone: '+91 22 2640 5500',
    email: 'mumbai@kawasaki.in',
    distance: '2.3 km',
    rating: 4.8,
    img: '/images/z900/studio-rf.jpg',
  },
  {
    id: 2,
    name: 'Kawasaki Motors Delhi',
    city: 'Delhi',
    address: 'A-45, Netaji Subhash Place, Pitampura, Delhi - 110034',
    phone: '+91 11 4560 7800',
    email: 'delhi@kawasaki.in',
    distance: '5.1 km',
    rating: 4.7,
    img: '/images/z900/studio-rs.jpg',
  },
  {
    id: 3,
    name: 'Kawasaki Bangalore South',
    city: 'Bangalore',
    address: '102, Hosur Road, Koramangala, Bangalore - 560034',
    phone: '+91 80 2553 6600',
    email: 'bangalore@kawasaki.in',
    distance: '3.7 km',
    rating: 4.9,
    img: '/images/z900/studio-ls.jpg',
  },
];

const DealerCard = ({ dealer, isActive, onClick, onBook, isLast }) => (
  <li
    className="dealer-card"
    style={{
      background: isActive ? 'rgba(120,190,32,0.045)' : 'transparent',
      borderLeft: isActive ? '2px solid #78BE20' : '2px solid transparent',
      borderBottom: isLast ? 'none' : '1px solid rgba(255,255,255,0.08)',
      transition: 'background-color 0.35s ease, border-color 0.35s ease',
    }}
  >
    <button
      type="button"
      onClick={() => onClick(dealer.id)}
      aria-pressed={isActive}
      className="w-full text-left block cursor-none"
      style={{ padding: '1.35rem 1.35rem 1rem', background: 'transparent', border: 'none' }}
    >
      <span className="flex items-center justify-between" style={{ gap: '1rem' }}>
        <span className="tech-label">{dealer.city}</span>
        <span
          className="font-tech"
          style={{
            fontSize: '0.66rem',
            fontWeight: 600,
            letterSpacing: '0.14em',
            fontVariantNumeric: 'tabular-nums',
            color: 'rgba(255,255,255,0.34)',
          }}
        >
          <HiStar
            size={11}
            aria-hidden="true"
            style={{ color: '#78BE20', verticalAlign: '-1px', marginRight: '4px' }}
          />
          {dealer.rating.toFixed(1)} &middot; {dealer.distance}
        </span>
      </span>
      <span
        className="block font-body"
        style={{
          fontSize: '0.98rem',
          fontWeight: 500,
          color: '#F4F5F2',
          marginTop: '0.55rem',
        }}
      >
        {dealer.name}
      </span>
      <span
        className="block body-copy"
        style={{
          fontSize: '0.82rem',
          lineHeight: 1.6,
          marginTop: '0.35rem',
          color: 'rgba(255,255,255,0.45)',
        }}
      >
        {dealer.address}
      </span>
    </button>

    <div
      className="flex flex-wrap items-center"
      style={{ gap: '1rem', padding: '0 1.35rem 1.35rem' }}
    >
      <a
        href={`tel:${dealer.phone.replace(/\s+/g, '')}`}
        aria-label={`Call ${dealer.name}`}
        className="flex items-center font-body text-faint hover:underline cursor-none"
        style={{ gap: '0.4rem', fontSize: '0.75rem' }}
      >
        <HiPhone size={12} aria-hidden="true" />
        {dealer.phone}
      </a>
      <a
        href={`mailto:${dealer.email}`}
        aria-label={`Email ${dealer.name}`}
        className="flex items-center font-body text-faint hover:underline cursor-none"
        style={{ gap: '0.4rem', fontSize: '0.75rem' }}
      >
        <HiMail size={12} aria-hidden="true" />
        {dealer.email}
      </a>
      {isActive && (
        <button
          type="button"
          onClick={() => onBook(dealer)}
          className="btn-primary"
          style={{ marginLeft: 'auto', padding: '0.7rem 1.5rem', fontSize: '0.62rem' }}
        >
          <HiCalendar size={13} aria-hidden="true" style={{ position: 'relative', zIndex: 1 }} />
          <span style={{ position: 'relative', zIndex: 1 }}>Book Test Ride</span>
        </button>
      )}
    </div>
  </li>
);

const DealerSection = () => {
  const [activeDealer, setActiveDealer] = useState(1);
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.dealer-card',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const trimmed = query.trim().toLowerCase();
  const filteredDealers = trimmed
    ? dealers.filter((d) =>
        `${d.name} ${d.city} ${d.address}`.toLowerCase().includes(trimmed)
      )
    : dealers;

  const handleBookTestRide = (dealer) => {
    setActiveDealer(dealer.id);
    if (nameRef.current) nameRef.current.focus({ preventScroll: true });
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputCls =
    'w-full font-body text-ink outline-none cursor-none transition-colors duration-300 border border-hairline focus:border-lime placeholder:text-faint';
  const inputStyle = {
    background: '#0B0C0D',
    padding: '0.8rem 1rem',
    fontSize: '0.9rem',
    lineHeight: 1.5,
  };
  const labelStyle = {
    display: 'block',
    fontSize: '0.62rem',
    fontWeight: 600,
    letterSpacing: '0.28em',
    textTransform: 'uppercase',
    color: '#A2A6AB',
    marginBottom: '0.5rem',
  };

  const mapPositions = [
    { top: '34%', left: '42%' },
    { top: '60%', left: '62%' },
    { top: '42%', left: '26%' },
  ];

  return (
    <section
      ref={sectionRef}
      id="dealers"
      className="section-shell relative overflow-hidden"
      style={{ background: '#050506' }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none stripes-accent"
        style={{ opacity: 0.5 }}
      />

      <div className="container-x relative">
        {/* Header */}
        <div className="section-head">
          <div>
            <Reveal className="section-tag" delay={0}>
              <span className="tag-index">08</span> Dealers
            </Reveal>
            <SplitText as="h2" className="section-title" delay={0.1} stagger={0.06}>
              FIND YOUR <span className="gradient-text">DEALER</span>
            </SplitText>
          </div>
          <Reveal as="p" className="section-lead" delay={0.3}>
            Locate your nearest Kawasaki showroom, then request a test ride — every
            booking is confirmed personally by the dealer within one working day.
          </Reveal>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{ gap: '2rem', alignItems: 'start' }}
        >
          {/* Dealer search + list */}
          <div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label
                htmlFor="dealer-search"
                className="block font-tech"
                style={labelStyle}
              >
                Search by city or postcode
              </label>
              <div className="relative">
                <HiSearch
                  size={16}
                  aria-hidden="true"
                  className="absolute top-1/2 left-4 text-faint"
                  style={{ transform: 'translateY(-50%)', pointerEvents: 'none' }}
                />
                <input
                  id="dealer-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Mumbai, Delhi, 560034"
                  className={inputCls}
                  style={{ ...inputStyle, padding: '0.85rem 1rem 0.85rem 2.75rem' }}
                />
              </div>
            </div>

            <ul className="panel" style={{ listStyle: 'none' }}>
              {filteredDealers.length === 0 ? (
                <li style={{ padding: '1.75rem 1.35rem' }}>
                  <p className="body-copy">
                    No dealers match &ldquo;{query.trim()}&rdquo;. Try a city like
                    Mumbai, Delhi or Bangalore.
                  </p>
                </li>
              ) : (
                filteredDealers.map((dealer, index) => (
                  <DealerCard
                    key={dealer.id}
                    dealer={dealer}
                    isActive={activeDealer === dealer.id}
                    onClick={setActiveDealer}
                    onBook={handleBookTestRide}
                    isLast={index === filteredDealers.length - 1}
                  />
                ))
              )}
            </ul>
          </div>

          {/* Test ride form */}
          <div
            ref={formRef}
            className="panel"
            style={{ background: '#101113', padding: 'clamp(1.5rem, 3vw, 2.5rem)' }}
          >
            <div
              className="flex items-start justify-between"
              style={{
                gap: '1.5rem',
                paddingBottom: '1.5rem',
                marginBottom: '1.75rem',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div>
                <span className="tech-label" style={{ display: 'block', marginBottom: '0.75rem' }}>
                  Test Ride
                </span>
                <h3
                  className="font-display"
                  style={{
                    fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                    lineHeight: 1,
                    letterSpacing: '0.03em',
                    textTransform: 'uppercase',
                    color: '#F4F5F2',
                  }}
                >
                  REQUEST YOUR <span className="gradient-text">Z900</span>
                </h3>
              </div>
              <HiCalendar
                size={28}
                aria-hidden="true"
                style={{ color: '#78BE20', flexShrink: 0, opacity: 0.9 }}
              />
            </div>

            <form onSubmit={handleSubmit} onChange={() => setSubmitted(false)}>
              <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: '1.1rem' }}>
                <div>
                  <label htmlFor="tr-name" className="block font-tech" style={labelStyle}>
                    Full name
                  </label>
                  <input
                    ref={nameRef}
                    id="tr-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g. Arjun Mehta"
                    className={inputCls}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="tr-phone" className="block font-tech" style={labelStyle}>
                    Phone
                  </label>
                  <input
                    id="tr-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    className={inputCls}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="tr-email" className="block font-tech" style={labelStyle}>
                    Email
                  </label>
                  <input
                    id="tr-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={inputCls}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="tr-date" className="block font-tech" style={labelStyle}>
                    Preferred date
                  </label>
                  <input
                    id="tr-date"
                    name="date"
                    type="date"
                    className={inputCls}
                    style={{ ...inputStyle, colorScheme: 'dark' }}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="tr-dealer" className="block font-tech" style={labelStyle}>
                    Preferred dealer
                  </label>
                  <select
                    id="tr-dealer"
                    name="dealer"
                    value={activeDealer}
                    onChange={(e) => setActiveDealer(Number(e.target.value))}
                    className={inputCls}
                    style={{ ...inputStyle, colorScheme: 'dark', paddingRight: '2rem' }}
                  >
                    {dealers.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.city} — {d.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>
                <span style={{ position: 'relative', zIndex: 1 }}>
                  {submitted ? 'Request Sent' : 'Request Test Ride'}
                </span>
                <HiArrowRight size={14} aria-hidden="true" style={{ position: 'relative', zIndex: 1 }} />
              </button>

              <p
                aria-live="polite"
                className="font-body"
                style={{
                  fontSize: '0.8rem',
                  lineHeight: 1.7,
                  marginTop: '1rem',
                  minHeight: '1.4em',
                  color: submitted ? '#78BE20' : 'rgba(255,255,255,0.34)',
                }}
              >
                {submitted
                  ? 'Request received — your preferred dealer will confirm the slot within one working day.'
                  : 'No payment required. Every request is confirmed by a dealer representative.'}
              </p>
            </form>
          </div>
        </div>

        {/* Dealer network map */}
        <div
          className="relative overflow-hidden"
          style={{
            marginTop: '2rem',
            height: '300px',
            border: '1px solid rgba(255,255,255,0.08)',
            background: 'linear-gradient(135deg, #0B0C0D, #101113)',
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(120,190,32,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(120,190,32,0.05) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
            }}
          />
          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none"
            style={{
              gap: '0.6rem',
              background: 'radial-gradient(ellipse at center, rgba(120,190,32,0.05) 0%, transparent 70%)',
            }}
          >
            <span className="tech-label">Dealer Network</span>
            <HiLocationMarker size={34} style={{ color: '#78BE20', opacity: 0.55 }} />
            <p
              className="font-body"
              style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.34)' }}
            >
              {dealers.length} Kawasaki showrooms near you
            </p>
          </div>

          {dealers.map((dealer, i) => {
            const pos = mapPositions[i];
            const isActive = activeDealer === dealer.id;
            return (
              <div
                key={dealer.id}
                className="absolute"
                style={{
                  top: pos.top,
                  left: pos.left,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveDealer(dealer.id)}
                  aria-label={`Select ${dealer.name}`}
                  aria-pressed={isActive}
                  className="flex items-center justify-center cursor-none"
                  style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: isActive ? 'rgba(120,190,32,0.22)' : 'rgba(5,5,6,0.85)',
                    border: '1px solid',
                    borderColor: isActive ? '#B6FF3C' : 'rgba(120,190,32,0.5)',
                    animation: isActive ? 'pulse-glow 2.4s ease-in-out infinite' : 'none',
                    transition: 'background-color 0.3s ease, border-color 0.3s ease',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: 'block',
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: isActive ? '#B6FF3C' : '#78BE20',
                    }}
                  />
                </button>
                {isActive && (
                  <span
                    className="absolute whitespace-nowrap"
                    style={{
                      top: '26px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      fontFamily: "'Chakra Petch', sans-serif",
                      fontSize: '0.6rem',
                      fontWeight: 600,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: '#B6FF3C',
                      background: 'rgba(5,5,6,0.9)',
                      border: '1px solid rgba(120,190,32,0.3)',
                      padding: '0.25rem 0.5rem',
                    }}
                  >
                    {dealer.city}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DealerSection;
