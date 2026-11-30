import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { IMAGES } from '../data/aquatilisData';

interface HeroSectionProps {
  audioPlaying: boolean;
  onToggleAudio: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  audioPlaying,
  onToggleAudio,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const specimenY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const specimenScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '26%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  const handleBeginExpedition = () => {
    const faunaEl = document.getElementById('fauna');
    if (faunaEl) {
      faunaEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#03080B] pt-24 pb-8 lg:pt-28 lg:pb-10"
    >
      {/* Base Ambient Depth Radial Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_54%_42%,#0A222D_0%,#051118_42%,#03080B_78%)]"
      />
      <div className="ocean-light-rays pointer-events-none absolute inset-0 z-0" />

      {/* Top Spacer */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 lg:px-12">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono-tech text-[11px] tracking-[0.26em] uppercase text-[#2DD4BF]"
        >
          Aquatilis Expedition — Deep Sea Research
        </motion.p>
      </div>

      {/* LAYERED DEPTH STAGE: Typography Behind Translucent Jellyfish */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-8 lg:px-12">
        {/* Layer 1 (z-10): Monumental Playfair Display Headline BEHIND the Jellyfish */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 w-full select-none"
        >
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(3.3rem,8.4vw,7.8rem)] font-extrabold leading-[0.88] tracking-[-0.02em] uppercase text-[#F1EFEA] text-balance"
          >
            THE OCEAN
            <br />
            IS ANOTHER
            <br />
            <span className="italic font-semibold text-[#E2C07D]">UNIVERSE.</span>
          </motion.h1>
        </motion.div>

        {/* Layer 2 (z-20): Translucent Glowing Jellyfish Floating IN FRONT OF Headline */}
        <motion.div
          style={{ y: specimenY, scale: specimenScale }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden will-change-transform"
        >
          <img
            src={IMAGES.heroJelly}
            alt="Giant translucent bioluminescent jellyfish floating in deep ocean water"
            referrerPolicy="no-referrer"
            className="h-[108%] w-full object-cover object-center mix-blend-screen opacity-95 [mask-image:radial-gradient(ellipse_78%_82%_at_52%_48%,black_42%,transparent_94%)]"
          />
        </motion.div>

        {/* Layer 3 (z-30): Readable Editorial Supporting Copy & Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-30 mt-8 max-w-xl"
        >
          <p className="rounded-none bg-[#03080B]/55 py-2 pr-4 text-base leading-relaxed text-slate-200 backdrop-blur-[2px] lg:text-[17px]">
            Beyond the reach of sunlight lies a world filled with extraordinary life, mysterious
            creatures and discoveries waiting to be made.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={handleBeginExpedition}
              className="group relative inline-flex items-center gap-4 border border-[#E2C07D]/65 bg-[#08171F]/85 px-7 py-3.5 font-mono-tech text-xs tracking-[0.2em] uppercase text-[#F5E1B8] whitespace-nowrap transition-all duration-200 hover:border-[#E2C07D] hover:bg-[#E2C07D]/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
            >
              <span>Begin the Expedition</span>
              <span
                aria-hidden="true"
                className="inline-block h-px w-6 bg-[#E2C07D] transition-all duration-200 group-hover:w-10"
              />
            </button>

            <button
              type="button"
              onClick={onToggleAudio}
              aria-pressed={audioPlaying}
              className="inline-flex items-center gap-2.5 border border-white/15 bg-[#03080B]/80 px-4 py-3.5 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-slate-300 whitespace-nowrap transition-colors hover:border-[#2DD4BF]/55 hover:text-[#2DD4BF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
            >
              {audioPlaying ? (
                <Volume2 className="h-3.5 w-3.5 text-[#2DD4BF]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-slate-400" />
              )}
              <span>{audioPlaying ? 'Hydrophone Active' : 'Ambient Soundscape'}</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Expedition Coordinates & Scroll Line */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-5">
          <div className="flex items-center gap-4">
            <div className="relative h-10 w-px overflow-hidden bg-white/15" aria-hidden="true">
              <motion.div
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1/2 w-full bg-[#E2C07D]"
              />
            </div>
            <div className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-slate-400">
              Scroll to Descend
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-slate-400">
            <span>36°48&apos;N · 122°02&apos;W</span>
            <span aria-hidden="true" className="text-white/20">
              /
            </span>
            <span>Depth -2,400 m</span>
            <span aria-hidden="true" className="text-white/20">
              /
            </span>
            <span className="text-[#E2C07D]">Expedition No. 001</span>
          </div>
        </div>
      </div>
    </section>
  );
};
