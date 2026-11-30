import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Creature, DEEP_SEA_FAUNA } from '../data/aquatilisData';

interface CreatureModalProps {
  creature: Creature | null;
  collection?: Creature[];
  onClose: () => void;
  onSelectCreature: (creature: Creature) => void;
}

export const CreatureModal: React.FC<CreatureModalProps> = ({
  creature,
  collection = DEEP_SEA_FAUNA,
  onClose,
  onSelectCreature,
}) => {
  useEffect(() => {
    if (!creature) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = collection.findIndex((c) => c.id === creature.id);
        onSelectCreature(collection[(idx + 1) % collection.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = collection.findIndex((c) => c.id === creature.id);
        onSelectCreature(collection[(idx - 1 + collection.length) % collection.length]);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [creature, collection, onClose, onSelectCreature]);

  const currentIdx = creature ? collection.findIndex((c) => c.id === creature.id) : -1;
  const prevCreature =
    currentIdx >= 0 ? collection[(currentIdx - 1 + collection.length) % collection.length] : null;
  const nextCreature =
    currentIdx >= 0 ? collection[(currentIdx + 1) % collection.length] : null;

  const minDepth = creature?.depthMinMeters ?? 0;
  const maxDepth = creature?.depthMaxMeters ?? 0;
  const startPercent = Math.min(92, (minDepth / 4000) * 100);
  const spanPercent = Math.max(8, Math.min(100 - startPercent, ((maxDepth - minDepth) / 4000) * 100));

  return (
    <AnimatePresence>
      {creature && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="creature-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#03080B]/95 p-4 backdrop-blur-xl sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-white/15 bg-[#08171F] lg:flex-row"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close species detail view"
              className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center border border-white/15 bg-[#03080B]/85 text-slate-200 transition-colors hover:border-[#E2C07D] hover:text-[#E2C07D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-72 w-full shrink-0 overflow-hidden bg-[#03080B] sm:h-96 lg:h-auto lg:w-1/2">
              <img
                src={creature.image}
                alt={`${creature.scientificName} — ${creature.commonName}`}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover ${creature.imageFocusClass ?? 'object-center'}`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03080B]/90 via-transparent to-[#03080B]/40" />

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-[#03080B]/75 px-6 py-4 backdrop-blur-sm">
                <span className="font-mono-tech text-xs tracking-[0.18em] uppercase text-[#E2C07D]">
                  {creature.specimenCode}
                </span>
                <span className="font-mono-tech text-xs tracking-[0.16em] uppercase text-slate-300">
                  {creature.coordinates}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6 sm:p-10">
              <div>
                <p className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#2DD4BF]">
                  Specimen {creature.index} · Phylum {creature.phylum}
                </p>

                <h2
                  id="creature-modal-title"
                  className="font-display mt-3 text-4xl font-bold italic text-[#F1EFEA] sm:text-5xl"
                >
                  {creature.scientificName}
                </h2>
                <p className="mt-1 text-base font-medium text-slate-300">
                  {creature.commonName}
                </p>

                <dl className="mt-7 grid grid-cols-1 gap-4 border-y border-white/10 py-5 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-slate-400">
                      Classification
                    </dt>
                    <dd className="mt-1 text-sm text-slate-100">{creature.classOrder}</dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-slate-400">
                      Verified Depth
                    </dt>
                    <dd className="mt-1 font-mono-tech text-sm text-[#2DD4BF]">
                      {creature.depthRange}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-slate-400">
                      Habitat Zone
                    </dt>
                    <dd className="mt-1 text-sm text-slate-100">{creature.habitat}</dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-slate-400">
                      Morphology Scale
                    </dt>
                    <dd className="mt-1 text-sm text-slate-100">{creature.bellDiameter}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-slate-400">
                      Optical / Bioluminescent Profile
                    </dt>
                    <dd className="mt-1 text-sm text-slate-200">{creature.bioluminescence}</dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.14em] uppercase text-slate-400">
                    <span>Ocean Column Range (0 – 4,000 m)</span>
                    <span className="text-[#E2C07D]">{creature.depthRange}</span>
                  </div>
                  <div className="relative mt-2 h-1.5 w-full bg-white/10">
                    <div
                      className="absolute top-0 h-full bg-gradient-to-r from-[#2DD4BF] to-[#E2C07D] transition-all duration-500"
                      style={{
                        left: `${startPercent}%`,
                        width: `${spanPercent}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="mt-7 space-y-4">
                  {creature.detailedNotes.map((paragraph, idx) => (
                    <p key={idx} className="text-sm leading-relaxed text-slate-300">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                {prevCreature && (
                  <button
                    type="button"
                    onClick={() => onSelectCreature(prevCreature)}
                    className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] uppercase text-slate-300 transition-colors hover:text-[#E2C07D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span className="truncate max-w-[140px] sm:max-w-none">
                      {prevCreature.scientificName}
                    </span>
                  </button>
                )}
                {nextCreature && (
                  <button
                    type="button"
                    onClick={() => onSelectCreature(nextCreature)}
                    className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] uppercase text-slate-300 transition-colors hover:text-[#E2C07D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
                  >
                    <span className="truncate max-w-[140px] sm:max-w-none">
                      {nextCreature.scientificName}
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
