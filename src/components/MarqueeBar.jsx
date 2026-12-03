import React from 'react';

const items = [
  { text: '948cc In-Line Four' },
  { text: '124 PS Power' },
  { text: '98.6 Nm Torque' },
  { text: '5" IPS TFT Display' },
  { text: 'Electronic Cruise Control' },
  { text: 'KQS Quick Shifter' },
  { text: 'IMU Rider Support' },
  { text: 'Radial-Mount Calipers' },
  { text: 'Dunlop Sportmax Q5A' },
  { text: '2027 Kawasaki Z900', accent: true },
];

const Group = ({ hidden = false }) => (
  <span className="inline-flex" aria-hidden={hidden || undefined}>
    {items.map((item) => (
      <span key={item.text} className="inline-flex items-center">
        <span
          className={`font-tech text-[0.62rem] font-semibold uppercase tracking-[0.25em] ${
            item.accent ? 'text-lime' : 'text-smoke'
          }`}
        >
          {item.text}
        </span>
        <span aria-hidden="true" className="mx-5 inline-block h-[3px] w-[3px] bg-lime/70" />
      </span>
    ))}
  </span>
);

const MarqueeBar = () => {
  return (
    <div
      className="marquee-wrapper relative overflow-hidden py-3"
      style={{
        background: '#050506',
        borderTop: '1px solid rgba(120,190,32,0.25)',
        borderBottom: '1px solid rgba(120,190,32,0.25)',
      }}
    >
      <div className="marquee-track">
        <Group />
        <Group hidden />
      </div>
    </div>
  );
};

export default MarqueeBar;
