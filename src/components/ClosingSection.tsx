import React from 'react';
import { motion } from 'motion/react';
import { IMAGES } from '../data/aquatilisData';
import { AquaticLogo } from './AquaticLogo';

interface ClosingSectionProps {
  onSelectArchiveTab?: (tab: 'research' | 'journal' | 'fact-badges') => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  onSelectArchiveTab,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openArchiveTab = (tab: 'research' | 'journal' | 'fact-badges') => {
    onSelectArchiveTab?.(tab);
    scrollToId('archive');
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#03080B]">
      {/* Final Cinematic Section with Typography Layered Behind Glowing Specimens */}
      <div className="relative flex min-h-[64vh] w-full items-center justify-center overflow-hidden py-20 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_48%,#081C24_0%,#03080B_75%)]"
        />

        {/* Layer 1 (z-10) + Layer 3 (z-30): Centered Editorial Block with Behind-Image Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center"
        >
          <p className="font-mono-tech text-xs tracking-[0.28em] uppercase text-[#2DD4BF]">
            The Ocean Is Waiting
          </p>

          <h2 className="font-display mt-4 text-[clamp(3.1rem,7.5vw,6.4rem)] font-extrabold leading-[0.88] uppercase text-[#F1EFEA] text-balance select-none">
            THE UNKNOWN IS{' '}
            <span className="italic font-semibold text-[#E2C07D]">CALLING.</span>
          </h2>

          <div className="relative z-30 mt-8 flex flex-col items-center">
            <p className="bg-[#03080B]/60 px-4 py-1.5 text-base leading-relaxed text-slate-200 backdrop-blur-[2px]">
              Explore the extraordinary. Discover what lies beneath.
            </p>

            <button
              type="button"
              onClick={() => scrollToId('expedition')}
              className="mt-6 border border-[#E2C07D]/65 bg-[#08171F]/90 px-8 py-3.5 font-mono-tech text-xs tracking-[0.22em] uppercase text-[#F5E1B8] whitespace-nowrap transition-all duration-200 hover:border-[#E2C07D] hover:bg-[#E2C07D]/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
            >
              Explore the Expedition
            </button>
          </div>
        </motion.div>

        {/* Layer 2 (z-20): Glowing Jellyfish & Comb Jelly Floating In Front of Title */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
        >
          <img
            src={IMAGES.closingAbyss}
            alt="Glowing deep-sea jellyfish and comb jelly drifting into ocean darkness"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center mix-blend-screen opacity-80 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_40%,transparent_94%)]"
          />
        </div>
      </div>

      {/* Minimalist Museum-Grade Footer */}
      <div className="relative z-30 border-t border-white/10 bg-[#03080B] py-12">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-4">
              <button
                type="button"
                onClick={scrollToTop}
                className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
                aria-label="Return to top"
              >
                <AquaticLogo />
              </button>
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-slate-400">
                Deep-sea pelagic research collective dedicated to documenting marine biodiversity
                and bioluminescence across uncharted oceanic zones.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-slate-400">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 font-mono-tech text-xs tracking-wider uppercase text-slate-300">
                {[
                  { id: 'discover', label: 'Discover' },
                  { id: 'fauna', label: 'Deep-Sea Fauna' },
                  { id: 'expedition', label: 'Expedition' },
                  { id: 'archive', label: 'Expedition Archive' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToId(link.id);
                      }}
                      className="transition-colors hover:text-[#E2C07D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-slate-400">
                Research &amp; Stations
              </h3>
              <ul className="mt-4 space-y-2.5 font-mono-tech text-xs text-slate-300">
                <li>Monterey Canyon Station</li>
                <li>North Atlantic Transect 001</li>
                <li>archive@aquatilis-expedition.org</li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-slate-400">
                Archive Tabs
              </h3>
              <ul className="mt-4 space-y-2.5 font-mono-tech text-xs tracking-wider uppercase text-slate-300">
                {[
                  { tab: 'research' as const, label: 'Research & Discoveries' },
                  { tab: 'journal' as const, label: 'Expedition Journal' },
                  { tab: 'fact-badges' as const, label: 'Aquatilis Fact Badges' },
                ].map((item) => (
                  <li key={item.tab}>
                    <a
                      href="#archive"
                      onClick={(e) => {
                        e.preventDefault();
                        openArchiveTab(item.tab);
                      }}
                      className="transition-colors hover:text-[#E2C07D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-slate-500 sm:flex-row sm:items-center">
            <span>© 2026 Aquatilis Deep-Sea Research Initiative</span>
            <span>Expedition No. 001 · Pelagic Monograph</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
