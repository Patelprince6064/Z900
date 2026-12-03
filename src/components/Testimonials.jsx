import React, { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import Reveal from './motion/Reveal';
import SplitText from './motion/SplitText';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Arjun Mehta',
    role: 'Track Day Enthusiast',
    location: 'Mumbai, India',
    avatar: 'https://i.pravatar.cc/80?img=11',
    rating: 5,
    text: "The Z900 is an absolute weapon. The throttle response is instant and the power delivery is brutally linear. It transforms every ride into something extraordinary.",
    km: '12,000 km',
  },
  {
    name: 'Rahul Singh',
    role: 'Highway Tourer',
    location: 'Delhi, India',
    avatar: 'https://i.pravatar.cc/80?img=32',
    rating: 5,
    text: "I've owned many bikes, but the Z900 has a soul like no other. The exhaust note at 8,000 RPM gives goosebumps every single time. Pure mechanical poetry.",
    km: '28,500 km',
  },
  {
    name: 'Priya Nair',
    role: 'Weekend Rider',
    location: 'Bangalore, India',
    avatar: 'https://i.pravatar.cc/80?img=47',
    rating: 5,
    text: "As a female rider, the Z900 is perfectly balanced. It's aggressive when you want it and manageable in traffic. The TFT display is gorgeous and packed with features.",
    km: '8,200 km',
  },
  {
    name: 'Vikram Patel',
    role: 'Supermoto Racer',
    location: 'Chennai, India',
    avatar: 'https://i.pravatar.cc/80?img=59',
    rating: 5,
    text: "I took mine to Kari Motor Speedway for a track day and the Z900 was absolutely stunning. The Quick Shifter makes it feel like a proper race machine.",
    km: '15,700 km',
  },
];

const Testimonials = () => {
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="section-shell relative overflow-hidden"
      style={{ background: '#050506' }}
    >
      {/* Background pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(120,190,32,0.06) 1px, transparent 0)',
          backgroundSize: '44px 44px',
        }}
      />

      <div className="container-x relative">
        {/* Header */}
        <div className="section-head">
          <div>
            <Reveal className="section-tag" delay={0}>
              <span className="tag-index">07</span> Riders
            </Reveal>
            <SplitText as="h2" className="section-title" delay={0.1} stagger={0.06}>
              WHAT RIDERS <span className="gradient-text">SAY</span>
            </SplitText>
          </div>
          <Reveal as="p" className="section-lead" delay={0.3}>
            Owners on what the Z900 is like to live with — the daily commute, the open
            highway and the occasional track day.
          </Reveal>
        </div>

        {/* Swiper */}
        <div style={{ '--swiper-theme-color': '#78BE20' }}>
          <Swiper
            modules={[Autoplay, Pagination]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            loop={true}
            style={{ paddingBottom: '52px' }}
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name}>
                <figure
                  className="panel relative flex flex-col h-full"
                  style={{ padding: '1.75rem 1.75rem 1.5rem', minHeight: '300px' }}
                >
                  {/* Opening quote mark */}
                  <span
                    aria-hidden="true"
                    className="absolute select-none pointer-events-none"
                    style={{
                      top: '0.25rem',
                      right: '1.25rem',
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: '6rem',
                      lineHeight: 1,
                      color: 'rgba(120,190,32,0.16)',
                    }}
                  >
                    &ldquo;
                  </span>

                  <blockquote className="relative flex-1">
                    <p
                      className="body-copy"
                      style={{ fontSize: '0.98rem', color: 'rgba(255,255,255,0.72)' }}
                    >
                      &ldquo;{t.text}&rdquo;
                    </p>
                  </blockquote>

                  {/* Bottom accent */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0"
                    style={{
                      height: '1px',
                      background: 'linear-gradient(90deg, rgba(120,190,32,0.7), transparent)',
                    }}
                  />

                  <figcaption
                    className="relative flex items-end justify-between"
                    style={{
                      gap: '1rem',
                      marginTop: '1.5rem',
                      paddingTop: '1.25rem',
                      borderTop: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div className="tech-label" style={{ color: '#F4F5F2' }}>
                        {t.name}
                      </div>
                      <div
                        className="font-body"
                        style={{
                          fontSize: '0.78rem',
                          color: 'rgba(255,255,255,0.34)',
                          marginTop: '0.4rem',
                        }}
                      >
                        {t.role} &middot; {t.location}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div
                        className="font-tech"
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          letterSpacing: '0.12em',
                          fontVariantNumeric: 'tabular-nums',
                          color: '#78BE20',
                        }}
                      >
                        {t.km}
                      </div>
                      <div
                        className="font-tech"
                        style={{
                          fontSize: '0.58rem',
                          letterSpacing: '0.24em',
                          textTransform: 'uppercase',
                          color: 'rgba(255,255,255,0.34)',
                          marginTop: '0.3rem',
                        }}
                      >
                        Mileage
                      </div>
                    </div>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Controls */}
        <div
          className="flex items-center justify-center"
          style={{ gap: '1rem', marginTop: '1.75rem' }}
        >
          <button
            type="button"
            onClick={() => swiperRef.current && swiperRef.current.slidePrev()}
            aria-label="Previous rider quote"
            className="flex items-center justify-center cursor-none border border-hairline text-smoke hover:border-lime hover:text-lime-bright transition-colors duration-300"
            style={{
              width: '44px',
              height: '44px',
              background: 'transparent',
              borderRadius: '2px',
            }}
          >
            <HiChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current && swiperRef.current.slideNext()}
            aria-label="Next rider quote"
            className="flex items-center justify-center cursor-none border border-hairline text-smoke hover:border-lime hover:text-lime-bright transition-colors duration-300"
            style={{
              width: '44px',
              height: '44px',
              background: 'transparent',
              borderRadius: '2px',
            }}
          >
            <HiChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
