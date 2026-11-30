import React from 'react';
import { motion } from 'motion/react';

const MISSION_PILLARS = [
  {
    index: '01',
    title: 'Discover unexplored marine ecosystems',
    detail:
      'Charting mesopelagic and bathypelagic water columns along submarine trenches rarely reached by optical surveys.',
  },
  {
    index: '02',
    title: 'Document extraordinary underwater organisms',
    detail:
      'In-situ dark-field cinematography capturing fragile gelatinous species and abyssal fauna intact without net capture.',
  },
  {
    index: '03',
    title: 'Explore deep-sea biodiversity',
    detail:
      'Cataloging bioluminescent morphology, thermal tolerance, and diel vertical migration corridors.',
  },
  {
    index: '04',
    title: 'Share scientific discoveries through visual storytelling',
    detail:
      'Translating field telemetry and oceanography into museum-grade monographs and open specimen ledgers.',
  },
];

export const MissionSection: React.FC = () => {
  return (
    <section
      id="discover"
      className="relative overflow-hidden border-t border-white/10 bg-[#03080B] py-16 lg:py-22"
    >
      <div className="abyss-radial-glow pointer-events-none absolute -left-32 top-10 h-[480px] w-[480px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Scientific Bathymetry Headline & Telemetry Graphic (No Repeated Jellyfish) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono-tech text-xs tracking-[0.26em] uppercase text-[#2DD4BF]">
              Our Mission
            </p>

            <h2 className="font-display mt-3 text-[clamp(2.2rem,4vw,3.6rem)] font-bold leading-[1.02] text-[#F1EFEA] text-balance">
              There is more to the ocean than we have ever{' '}
              <span className="italic text-[#E2C07D]">seen.</span>
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-slate-300 lg:text-base">
              More than eighty percent of Earth&apos;s ocean remains unmapped. Aquatilis unites
              marine biologists, cinematographers, and submersible engineers to document life
              thriving between sunlit currents and the abyssal floor.
            </p>

            {/* Bespoke Scientific Bathymetric Horizon Diagram */}
            <div className="mt-8 border border-white/10 bg-[#08171F]/65 p-5">
              <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] uppercase text-slate-400">
                <span>Acoustic Transect Profile</span>
                <span className="text-[#E2C07D]">0 — 6,000 m</span>
              </div>
              <svg
                viewBox="0 0 360 110"
                className="mt-3 h-24 w-full text-[#2DD4BF]"
                fill="none"
                aria-hidden="true"
              >
                <line x1="0" y1="22" x2="360" y2="22" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                <line x1="0" y1="54" x2="360" y2="54" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                <line x1="0" y1="86" x2="360" y2="86" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                <path
                  d="M0 16 C60 18, 95 44, 150 56 C205 68, 250 96, 360 92"
                  stroke="#E2C07D"
                  strokeWidth="1.4"
                />
                <path
                  d="M0 28 C80 30, 120 50, 185 72 C245 92, 295 82, 360 76"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                />
                <circle cx="150" cy="56" r="3" fill="#E2C07D" />
                <circle cx="245" cy="87" r="3" fill="currentColor" />
              </svg>
            </div>
          </motion.div>

          {/* Right: 4 Compact Expedition Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="divide-y divide-white/10 border-y border-white/10">
              {MISSION_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono-tech text-xs tracking-[0.2em] text-[#E2C07D] sm:col-span-2">
                    {pillar.index}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-base font-semibold tracking-wide text-[#F1EFEA]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
