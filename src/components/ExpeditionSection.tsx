import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
import {
  Creature,
  DEEP_SEA_FAUNA,
  EXPEDITION_STAGES,
} from '../data/aquatilisData';

interface ExpeditionSectionProps {
  onSelectCreature: (creature: Creature) => void;
}

export const ExpeditionSection: React.FC<ExpeditionSectionProps> = ({
  onSelectCreature,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentStage = EXPEDITION_STAGES[activeIdx];

  const handleOpenSpecies = (creatureId: string) => {
    const found = DEEP_SEA_FAUNA.find((c) => c.id === creatureId);
    if (found) onSelectCreature(found);
  };

  return (
    <section
      id="expedition"
      className="relative overflow-hidden border-t border-white/10 bg-[#03080B] py-16 lg:py-22"
    >
      <div className="abyss-radial-glow pointer-events-none absolute right-1/4 top-0 h-[480px] w-[480px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section Header + Live Bathymetric Readout */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.26em] uppercase text-[#2DD4BF]">
              Vertical Water Column · Dive Log 001
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.3rem,4.6vw,4rem)] font-bold leading-[0.98] text-[#F1EFEA] text-balance">
              Descending into the <span className="italic text-[#E2C07D]">Unknown</span>
            </h2>
          </div>

          <div className="flex items-center gap-6 border border-white/12 bg-[#08171F]/80 px-5 py-3.5">
            <div>
              <span className="block font-mono-tech text-[10px] tracking-[0.2em] uppercase text-slate-400">
                Current Stratum Depth
              </span>
              <span className="font-mono-tech text-xl font-bold text-[#E2C07D]">
                -{currentStage.depthNumeric.toLocaleString()} m
              </span>
            </div>
            <div className="h-8 w-px bg-white/15" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Ascend to shallower stage"
                disabled={activeIdx === 0}
                onClick={() => setActiveIdx((p) => Math.max(0, p - 1))}
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-slate-200 transition-colors hover:border-[#E2C07D] hover:text-[#E2C07D] disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Descend to deeper stage"
                disabled={activeIdx === EXPEDITION_STAGES.length - 1}
                onClick={() =>
                  setActiveIdx((p) => Math.min(EXPEDITION_STAGES.length - 1, p + 1))
                }
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-slate-200 transition-colors hover:border-[#E2C07D] hover:text-[#E2C07D] disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Stage Selector + Telemetry Panel (Zero Repeated Images) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {EXPEDITION_STAGES.map((stage, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`group flex w-full items-center justify-between gap-4 py-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D] ${
                      isActive ? 'pl-4 bg-[#08171F]/80' : 'px-2 hover:pl-4 hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono-tech text-xs tracking-[0.2em] ${
                          isActive ? 'text-[#E2C07D]' : 'text-slate-500 group-hover:text-slate-300'
                        }`}
                      >
                        {stage.number}
                      </span>
                      <div>
                        <span
                          className={`font-display block text-2xl font-bold transition-colors ${
                            isActive ? 'text-[#F1EFEA]' : 'text-slate-400 group-hover:text-slate-100'
                          }`}
                        >
                          {stage.title}
                        </span>
                        <span className="mt-0.5 block font-mono-tech text-[11px] tracking-[0.14em] uppercase text-slate-400">
                          {stage.depthRange} · {stage.zoneName}
                        </span>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`h-px transition-all duration-300 ${
                        isActive ? 'w-9 bg-[#E2C07D]' : 'w-4 bg-white/20 group-hover:w-7'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between border border-white/12 bg-[#08171F]/70 p-6 sm:p-8"
              >
                <div>
                  {/* Bespoke Depth Stratum Gauge */}
                  <div className="border border-white/10 bg-[#03080B]/70 p-5">
                    <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.16em] uppercase">
                      <span className="text-[#2DD4BF]">
                        {currentStage.number} — {currentStage.zoneName}
                      </span>
                      <span className="text-[#E2C07D]">{currentStage.depthRange}</span>
                    </div>
                    <div className="relative mt-4 h-2 w-full bg-white/10">
                      <div
                        className="absolute top-0 h-full bg-gradient-to-r from-[#2DD4BF] to-[#E2C07D] transition-all duration-500"
                        style={{
                          width: `${Math.min(100, Math.max(12, (currentStage.depthNumeric / 5000) * 100))}%`,
                        }}
                      />
                    </div>
                    <div className="mt-2 flex justify-between font-mono-tech text-[10px] text-slate-500">
                      <span>0 m</span>
                      <span>1,000 m</span>
                      <span>4,000 m</span>
                      <span>6,000 m</span>
                    </div>
                  </div>

                  {/* Environmental Parameters */}
                  <dl className="mt-6 grid grid-cols-3 gap-4 border-b border-white/10 pb-5">
                    <div>
                      <dt className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-slate-400">
                        Temperature
                      </dt>
                      <dd className="font-mono-tech mt-1 text-base text-[#F1EFEA] sm:text-lg">
                        {currentStage.temperature}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-slate-400">
                        Pressure
                      </dt>
                      <dd className="font-mono-tech mt-1 text-base text-[#F1EFEA] sm:text-lg">
                        {currentStage.pressure}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-slate-400">
                        Solar Flux
                      </dt>
                      <dd className="font-mono-tech mt-1 text-sm text-[#2DD4BF] sm:text-base">
                        {currentStage.lightLevel}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-6 text-base leading-relaxed text-slate-200">
                    {currentStage.description}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {currentStage.environmentNotes}
                  </p>
                </div>

                {/* Marine Life Discovered in This Zone */}
                <div className="mt-7 border-t border-white/10 pt-5">
                  <span className="font-mono-tech block text-[11px] tracking-[0.18em] uppercase text-slate-400">
                    Marine Life Documented in Zone
                  </span>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {currentStage.discoveredLife.map((item) => (
                      <button
                        key={item.creatureId}
                        type="button"
                        onClick={() => handleOpenSpecies(item.creatureId)}
                        className="inline-flex items-center gap-2 border border-[#E2C07D]/40 bg-[#E2C07D]/10 px-4 py-2 font-mono-tech text-xs tracking-[0.12em] uppercase text-[#F5E1B8] whitespace-nowrap transition-colors hover:border-[#E2C07D] hover:bg-[#E2C07D]/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
                      >
                        <span>{item.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
