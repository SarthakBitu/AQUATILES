import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  Creature,
  DEEP_SEA_FAUNA,
  FACT_BADGES,
  FactBadge,
  JOURNAL_ARTICLES,
  JournalArticle,
  RESEARCH_ITEMS,
  ResearchItem,
} from '../data/aquatilisData';

export type ArchiveTab = 'research' | 'journal' | 'fact-badges';

interface ArchiveTabsSectionProps {
  activeTab: ArchiveTab;
  onChangeTab: (tab: ArchiveTab) => void;
  onSelectCreature: (creature: Creature) => void;
}

const SpecimenDiagram: React.FC<{
  type: FactBadge['diagramType'];
  large?: boolean;
}> = ({ type, large = false }) => {
  const heightClass = large ? 'h-36' : 'h-20';
  if (type === 'bell-cross-section') {
    return (
      <svg viewBox="0 0 180 96" className={`${heightClass} w-full text-[#E2C07D]/80`} fill="none">
        <path
          d="M25 58C25 26 54 10 90 10C126 10 155 26 155 58"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M36 58C36 33 60 19 90 19C120 19 144 33 144 58"
          stroke="#2DD4BF"
          strokeWidth="0.7"
          strokeDasharray="3 3"
        />
        <line x1="15" y1="58" x2="165" y2="58" stroke="rgba(255,255,255,0.18)" strokeWidth="0.75" />
        <line x1="90" y1="6" x2="90" y2="92" stroke="rgba(255,255,255,0.14)" strokeWidth="0.75" />
        <path d="M68 58C68 74 64 82 58 92" stroke="currentColor" strokeWidth="0.85" />
        <path d="M90 58V92" stroke="currentColor" strokeWidth="0.85" />
        <path d="M112 58C112 74 116 82 122 92" stroke="currentColor" strokeWidth="0.85" />
        <circle cx="90" cy="34" r="3" stroke="#2DD4BF" strokeWidth="1" />
      </svg>
    );
  }
  if (type === 'biolum-wave') {
    return (
      <svg viewBox="0 0 180 96" className={`${heightClass} w-full text-[#2DD4BF]/85`} fill="none">
        <circle cx="90" cy="48" r="36" stroke="#E2C07D" strokeWidth="0.9" strokeDasharray="4 4" />
        <circle cx="90" cy="48" r="24" stroke="currentColor" strokeWidth="1" />
        <circle cx="90" cy="48" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
        <line x1="20" y1="48" x2="160" y2="48" stroke="rgba(255,255,255,0.15)" strokeWidth="0.75" />
        <line x1="90" y1="8" x2="90" y2="88" stroke="rgba(255,255,255,0.15)" strokeWidth="0.75" />
        <circle cx="114" cy="48" r="2.5" fill="#E2C07D" />
        <circle cx="66" cy="48" r="2.5" fill="currentColor" />
      </svg>
    );
  }
  if (type === 'ctene-array') {
    return (
      <svg viewBox="0 0 180 96" className={`${heightClass} w-full text-[#2DD4BF]/80`} fill="none">
        <ellipse cx="90" cy="48" rx="52" ry="32" stroke="#E2C07D" strokeWidth="1" />
        <ellipse cx="90" cy="48" rx="34" ry="32" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 3" />
        <ellipse cx="90" cy="48" rx="16" ry="32" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 3" />
        <line x1="90" y1="10" x2="90" y2="86" stroke="rgba(255,255,255,0.2)" strokeWidth="0.75" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 96" className={`${heightClass} w-full text-[#E2C07D]/80`} fill="none">
      <line x1="30" y1="14" x2="30" y2="84" stroke="rgba(255,255,255,0.25)" strokeWidth="0.9" />
      <path d="M30 22H150" stroke="rgba(255,255,255,0.12)" strokeWidth="0.75" />
      <path d="M30 48H150" stroke="rgba(255,255,255,0.12)" strokeWidth="0.75" />
      <path d="M30 74H150" stroke="rgba(255,255,255,0.12)" strokeWidth="0.75" />
      <path d="M38 22C65 28 88 46 142 78" stroke="#2DD4BF" strokeWidth="1.2" />
      <circle cx="88" cy="46" r="3" fill="#E2C07D" />
    </svg>
  );
};

export const ArchiveTabsSection: React.FC<ArchiveTabsSectionProps> = ({
  activeTab,
  onChangeTab,
  onSelectCreature,
}) => {
  const [openResearch, setOpenResearch] = useState<ResearchItem | null>(null);
  const [openArticle, setOpenArticle] = useState<JournalArticle | null>(null);
  const [openBadge, setOpenBadge] = useState<FactBadge | null>(null);

  const anyModalOpen = Boolean(openResearch || openArticle || openBadge);

  useEffect(() => {
    if (!anyModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenResearch(null);
        setOpenArticle(null);
        setOpenBadge(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [anyModalOpen]);

  const handleInspectSpecies = (creatureId: string) => {
    const found = DEEP_SEA_FAUNA.find((c) => c.id === creatureId);
    if (found) {
      setOpenArticle(null);
      setOpenBadge(null);
      onSelectCreature(found);
    }
  };

  return (
    <section
      id="archive"
      className="relative border-t border-white/10 bg-[#08171F] py-16 lg:py-22"
    >
      <div className="abyss-radial-glow pointer-events-none absolute right-0 top-12 h-[540px] w-[540px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section Heading & 3-Tab Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs tracking-[0.26em] uppercase text-[#2DD4BF]">
              Scientific Compendium · Interactive Archive
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.3rem,4.6vw,4rem)] font-bold leading-[0.98] text-[#F1EFEA] text-balance">
              Expedition <span className="italic text-[#E2C07D]">Archive</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 lg:text-base">
              Switch between peer-reviewed research monographs, field dispatches, and specimen fact
              badges—select any entry to expand its full dossier.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Expedition Archive Sections"
            className="flex flex-wrap items-center gap-1 border border-white/15 bg-[#03080B]/85 p-1 self-start"
          >
            {(
              [
                { id: 'research', label: 'Research & Discoveries' },
                { id: 'journal', label: 'Expedition Journal' },
                { id: 'fact-badges', label: 'Aquatilis Fact Badges' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeTab(tab.id)}
                  className={`px-4 py-2.5 font-mono-tech text-[11px] tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D] ${
                    active
                      ? 'border border-[#E2C07D]/50 bg-[#E2C07D]/15 text-[#F5E1B8]'
                      : 'border border-transparent text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tab Viewport */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            {/* TAB 1: RESEARCH & DISCOVERIES */}
            {activeTab === 'research' && (
              <motion.div
                key="tab-research"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="divide-y divide-white/10 border-y border-white/10 bg-[#03080B]/65"
              >
                {RESEARCH_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setOpenResearch(item)}
                    className="group flex w-full flex-col gap-4 px-5 py-6 text-left transition-colors hover:bg-[#08171F] sm:flex-row sm:items-center sm:justify-between lg:px-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
                  >
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] tracking-[0.18em] uppercase">
                        <span className="text-[#E2C07D]">{item.index}</span>
                        <span aria-hidden="true" className="text-white/20">
                          /
                        </span>
                        <span className="text-[#2DD4BF]">{item.pillar}</span>
                        <span aria-hidden="true" className="text-white/20">
                          ·
                        </span>
                        <span className="text-slate-400">{item.year}</span>
                      </div>

                      <h3 className="font-display mt-2 text-2xl font-bold text-[#F1EFEA] transition-colors group-hover:text-[#E2C07D] lg:text-3xl">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {item.abstract}
                      </p>

                      <p className="mt-2 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-slate-400">
                        {item.leadAuthor} · {item.sampleSize}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-2 border border-[#E2C07D]/35 bg-[#E2C07D]/10 px-4 py-2.5 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#F5E1B8] whitespace-nowrap shrink-0 transition-colors group-hover:border-[#E2C07D] group-hover:bg-[#E2C07D]/20">
                      <span>Elaborate Paper</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                ))}
              </motion.div>
            )}

            {/* TAB 2: EXPEDITION JOURNAL */}
            {activeTab === 'journal' && (
              <motion.div
                key="tab-journal"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-6 md:grid-cols-2"
              >
                {JOURNAL_ARTICLES.map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => setOpenArticle(article)}
                    className="group flex h-full flex-col justify-between border border-white/10 bg-[#03080B]/80 p-6 text-left transition-colors hover:border-[#E2C07D]/45 hover:bg-[#03080B] lg:p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-slate-400">
                        <span className="text-[#2DD4BF]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>

                      <h3 className="font-display mt-3 text-2xl font-bold leading-snug text-[#F1EFEA] transition-colors group-hover:text-[#E2C07D] lg:text-3xl">
                        {article.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-slate-400">
                        {article.author} · {article.depthLogged}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#E2C07D] whitespace-nowrap shrink-0 transition-transform duration-200 group-hover:translate-x-1">
                        <span>Read Full Dispatch</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}

            {/* TAB 3: AQUATILIS FACT BADGES */}
            {activeTab === 'fact-badges' && (
              <motion.div
                key="tab-fact-badges"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-px border border-white/12 bg-white/10 lg:grid-cols-4"
              >
                {FACT_BADGES.map((badge) => (
                  <button
                    key={badge.id}
                    type="button"
                    onClick={() => setOpenBadge(badge)}
                    className={`${badge.colSpan} group flex flex-col justify-between bg-[#03080B] p-6 text-left transition-colors hover:bg-[#08171F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]`}
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                        <span className="font-mono-tech text-xs tracking-[0.2em] text-[#E2C07D]">
                          {badge.code}
                        </span>
                        <span className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-slate-400">
                          {badge.classification}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-center border border-white/10 bg-[#08171F]/65 p-3">
                        <SpecimenDiagram type={badge.diagramType} />
                      </div>

                      <h3 className="font-display mt-4 text-2xl font-bold italic text-[#F1EFEA] transition-colors group-hover:text-[#E2C07D]">
                        {badge.speciesName}
                      </h3>
                      <p className="mt-0.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-slate-400">
                        {badge.habitat}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {badge.verifiedFact}
                      </p>
                    </div>

                    <div className="mt-5 flex items-end justify-between border-t border-white/10 pt-3.5">
                      <div>
                        <span className="font-mono-tech text-xl font-bold text-[#2DD4BF]">
                          {badge.metricValue}
                        </span>
                        <span className="ml-2 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-slate-400">
                          {badge.metricUnit}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#E2C07D]">
                        <span>Expand</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ELABORATION MODAL 1: FULL RESEARCH MONOGRAPH DOSSIER */}
      <AnimatePresence>
        {openResearch && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="research-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#03080B]/95 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#08171F] p-6 sm:p-10"
            >
              <button
                type="button"
                onClick={() => setOpenResearch(null)}
                aria-label="Close research monograph"
                className="sticky float-right top-0 z-20 flex h-11 w-11 items-center justify-center border border-white/15 bg-[#03080B]/85 text-slate-200 hover:border-[#E2C07D] hover:text-[#E2C07D]"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#2DD4BF]">
                {openResearch.index} · {openResearch.pillar} · {openResearch.year}
              </p>

              <h3
                id="research-modal-title"
                className="font-display mt-3 text-3xl font-bold leading-tight text-[#F1EFEA] sm:text-4xl text-balance"
              >
                {openResearch.title}
              </h3>

              <p className="mt-2 font-mono-tech text-xs tracking-[0.12em] uppercase text-slate-400">
                {openResearch.leadAuthor} · {openResearch.publication}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-white/10 py-4 sm:grid-cols-3">
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-slate-400">
                    Primary Finding
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-[#E2C07D]">
                    {openResearch.keyFinding}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-slate-400">
                    Dataset Scope
                  </dt>
                  <dd className="font-mono-tech mt-1 text-xs text-[#2DD4BF]">
                    {openResearch.sampleSize}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-slate-400">
                    Instrumentation
                  </dt>
                  <dd className="mt-1 text-xs text-slate-200">{openResearch.instrumentation}</dd>
                </div>
              </dl>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#2DD4BF]">
                    Abstract
                  </h4>
                  <p className="mt-2 text-base leading-relaxed text-slate-200">
                    {openResearch.abstract}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#2DD4BF]">
                    Field Methodology
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {openResearch.methodology}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#2DD4BF]">
                    Key Scientific Observations
                  </h4>
                  <ul className="mt-2 space-y-2.5 text-sm leading-relaxed text-slate-300">
                    {openResearch.detailedPoints.map((pt, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="font-mono-tech text-xs text-[#E2C07D]">
                          0{i + 1}
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const idx = RESEARCH_ITEMS.findIndex((r) => r.id === openResearch.id);
                    setOpenResearch(
                      RESEARCH_ITEMS[(idx - 1 + RESEARCH_ITEMS.length) % RESEARCH_ITEMS.length]
                    );
                  }}
                  className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] uppercase text-slate-300 hover:text-[#E2C07D]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous Monograph</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = RESEARCH_ITEMS.findIndex((r) => r.id === openResearch.id);
                    setOpenResearch(RESEARCH_ITEMS[(idx + 1) % RESEARCH_ITEMS.length]);
                  }}
                  className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] uppercase text-slate-300 hover:text-[#E2C07D]"
                >
                  <span>Next Monograph</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ELABORATION MODAL 2: EXPEDITION JOURNAL DISPATCH READER */}
      <AnimatePresence>
        {openArticle && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="journal-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#03080B]/95 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#08171F] p-6 sm:p-12"
            >
              <button
                type="button"
                onClick={() => setOpenArticle(null)}
                aria-label="Close journal article"
                className="sticky float-right top-0 z-20 flex h-11 w-11 items-center justify-center border border-white/15 bg-[#03080B]/85 text-slate-200 hover:border-[#E2C07D] hover:text-[#E2C07D]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#2DD4BF]">
                <span>{openArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-300">{openArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-400">{openArticle.depthLogged}</span>
              </div>

              <h3
                id="journal-modal-title"
                className="font-display mt-4 text-3xl font-bold leading-tight text-[#F1EFEA] sm:text-5xl text-balance"
              >
                {openArticle.title}
              </h3>

              <p className="mt-3 font-mono-tech text-xs tracking-[0.14em] uppercase text-slate-400">
                By {openArticle.author} · {openArticle.location}
              </p>

              <div className="mx-auto mt-8 max-w-prose space-y-6 border-t border-white/10 pt-8">
                {openArticle.bodyParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={`text-base leading-[1.8] text-slate-200 ${
                      idx === 0
                        ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#E2C07D]'
                        : ''
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-8 border border-white/10 bg-[#03080B]/70 p-5">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#2DD4BF]">
                  Field Observation Notes
                </span>
                <ul className="mt-2.5 space-y-1.5 text-sm text-slate-300">
                  {openArticle.fieldNotes.map((note, idx) => (
                    <li key={idx}>· {note}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <span className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-slate-400">
                  {openArticle.citation}
                </span>
                <button
                  type="button"
                  onClick={() => handleInspectSpecies(openArticle.creatureId)}
                  className="inline-flex items-center gap-2 border border-[#E2C07D]/45 bg-[#E2C07D]/10 px-4 py-2 font-mono-tech text-xs tracking-[0.14em] uppercase text-[#F5E1B8] hover:border-[#E2C07D] hover:bg-[#E2C07D]/20"
                >
                  <span>Inspect Featured Specimen</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ELABORATION MODAL 3: AQUATILIS FACT BADGE DETAIL */}
      <AnimatePresence>
        {openBadge && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="badge-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#03080B]/95 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-[#08171F] p-6 sm:p-10"
            >
              <button
                type="button"
                onClick={() => setOpenBadge(null)}
                aria-label="Close fact badge detail"
                className="sticky float-right top-0 z-20 flex h-11 w-11 items-center justify-center border border-white/15 bg-[#03080B]/85 text-slate-200 hover:border-[#E2C07D] hover:text-[#E2C07D]"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#E2C07D]">
                {openBadge.code} · {openBadge.classification}
              </p>

              <h3
                id="badge-modal-title"
                className="font-display mt-3 text-3xl font-bold italic text-[#F1EFEA] sm:text-4xl"
              >
                {openBadge.speciesName}
              </h3>
              <p className="mt-1 font-mono-tech text-xs tracking-[0.12em] uppercase text-slate-400">
                {openBadge.habitat}
              </p>

              <div className="mt-6 flex items-center justify-center border border-white/10 bg-[#03080B]/80 p-6">
                <SpecimenDiagram type={openBadge.diagramType} large />
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-4">
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-slate-400">
                    Primary Metric
                  </dt>
                  <dd className="mt-1">
                    <span className="font-mono-tech text-2xl font-bold text-[#2DD4BF]">
                      {openBadge.metricValue}
                    </span>
                    <span className="ml-2 font-mono-tech text-xs text-slate-400">
                      {openBadge.metricUnit}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-slate-400">
                    {openBadge.secondaryMetricLabel}
                  </dt>
                  <dd className="font-mono-tech mt-1 text-base text-[#E2C07D]">
                    {openBadge.secondaryMetricValue}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 space-y-3">
                <p className="text-base font-medium leading-relaxed text-slate-100">
                  {openBadge.verifiedFact}
                </p>
                {openBadge.elaborationNotes.map((note, idx) => (
                  <p key={idx} className="text-sm leading-relaxed text-slate-300">
                    {note}
                  </p>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const idx = FACT_BADGES.findIndex((b) => b.id === openBadge.id);
                    setOpenBadge(
                      FACT_BADGES[(idx - 1 + FACT_BADGES.length) % FACT_BADGES.length]
                    );
                  }}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs tracking-[0.14em] uppercase text-slate-300 hover:text-[#E2C07D]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev Badge</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleInspectSpecies(openBadge.creatureId)}
                  className="inline-flex items-center gap-2 border border-[#E2C07D]/45 bg-[#E2C07D]/10 px-4 py-2 font-mono-tech text-xs tracking-[0.14em] uppercase text-[#F5E1B8] hover:border-[#E2C07D] hover:bg-[#E2C07D]/20"
                >
                  <span>Open Full Specimen</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
