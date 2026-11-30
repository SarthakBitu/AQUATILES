import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { Creature, DEEP_SEA_FAUNA, FaunaGroup } from '../data/aquatilisData';

interface FaunaDirectorySectionProps {
  onSelectFauna: (creature: Creature) => void;
}

type GroupFilter = 'All' | FaunaGroup;
type SortOption = 'depth-desc' | 'depth-asc' | 'name';

const GROUPS: GroupFilter[] = [
  'All',
  'Cephalopods & Fish',
  'Crustaceans & Siphonophores',
  'Sea Angels',
  'Deep-Water Sharks',
];

export const FaunaDirectorySection: React.FC<FaunaDirectorySectionProps> = ({
  onSelectFauna,
}) => {
  const [activeGroup, setActiveGroup] = useState<GroupFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('depth-desc');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFauna = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = DEEP_SEA_FAUNA.filter((item) => {
      const matchesGroup =
        activeGroup === 'All' || item.faunaGroup === activeGroup;
      if (!matchesGroup) return false;
      if (!query) return true;
      return (
        item.scientificName.toLowerCase().includes(query) ||
        item.commonName.toLowerCase().includes(query) ||
        item.classOrder.toLowerCase().includes(query) ||
        item.habitat.toLowerCase().includes(query)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'depth-desc') return b.depthMaxMeters - a.depthMaxMeters;
      if (sortBy === 'depth-asc') return a.depthMaxMeters - b.depthMaxMeters;
      return a.scientificName.localeCompare(b.scientificName);
    });
  }, [activeGroup, sortBy, searchQuery]);

  const resetFilters = () => {
    setActiveGroup('All');
    setSearchQuery('');
    setSortBy('depth-desc');
  };

  return (
    <section
      id="fauna"
      className="relative border-t border-white/10 bg-[#03080B] py-16 lg:py-22"
    >
      <div className="abyss-radial-glow pointer-events-none absolute left-0 top-1/3 h-[540px] w-[540px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Directory Editorial Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs tracking-[0.26em] uppercase text-[#2DD4BF]">
              Deep-Sea Fauna Directory · Multi-Taxa Ledger
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.3rem,4.6vw,4rem)] font-bold leading-[0.98] text-[#F1EFEA] text-balance">
              Beyond the <span className="italic text-[#E2C07D]">Medusae</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 lg:text-base">
              Verified field records of bathypelagic cephalopods, bioluminescent fish, abyssal
              crustaceans, colonial siphonophores, pelagic sea angels, and deep-water sharks.
            </p>
          </div>

          <div className="font-mono-tech text-xs tracking-[0.18em] uppercase text-slate-400">
            Showing <span className="text-[#E2C07D]">0{filteredFauna.length}</span> / 0
            {DEEP_SEA_FAUNA.length} Specimens
          </div>
        </div>

        {/* Filter Tabs + Search & Depth Sort Bar */}
        <div className="mt-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter deep-sea fauna by zoological group"
            className="flex flex-wrap items-center gap-1 border border-white/15 bg-[#08171F] p-1"
          >
            {GROUPS.map((group) => {
              const active = activeGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(group)}
                  className={`px-3.5 py-2 font-mono-tech text-[11px] tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D] ${
                    active
                      ? 'border border-[#E2C07D]/45 bg-[#E2C07D]/15 text-[#F5E1B8]'
                      : 'border border-transparent text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {group === 'All' ? 'All Fauna (06)' : group}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search species name..."
                aria-label="Search deep-sea fauna by scientific or common name"
                className="w-full border border-white/15 bg-[#08171F] py-2.5 pl-9 pr-9 font-mono-tech text-xs text-slate-100 placeholder:text-slate-500 focus:border-[#E2C07D] focus:outline-none sm:w-56"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort deep-sea fauna"
              className="border border-white/15 bg-[#08171F] px-4 py-2.5 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-slate-200 focus:border-[#E2C07D] focus:outline-none"
            >
              <option value="depth-desc">Sort: Deepest Habitat</option>
              <option value="depth-asc">Sort: Shallowest Habitat</option>
              <option value="name">Sort: Binomial A–Z</option>
            </select>
          </div>
        </div>

        {/* 3-Column Specimen Ledger Grid or Empty Recovery */}
        {filteredFauna.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center border border-white/10 bg-[#08171F]/60 px-6 py-16 text-center">
            <p className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#E2C07D]">
              No Matching Specimens
            </p>
            <p className="mt-3 max-w-md text-sm text-slate-300">
              No recorded deep-sea fauna matched your current search or taxonomic group filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 border border-[#E2C07D]/50 bg-[#E2C07D]/10 px-6 py-2.5 font-mono-tech text-xs tracking-[0.16em] uppercase text-[#F5E1B8] transition-colors hover:border-[#E2C07D] hover:bg-[#E2C07D]/20"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredFauna.map((animal, idx) => (
              <motion.article
                key={animal.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between overflow-hidden border border-white/10 bg-[#08171F]"
              >
                <button
                  type="button"
                  onClick={() => onSelectFauna(animal)}
                  className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#03080B]">
                    <img
                      src={animal.image}
                      alt={`${animal.scientificName} — ${animal.commonName}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08171F] via-[#08171F]/20 to-transparent" />

                    <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-4 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-slate-300">
                      <span>{animal.index}</span>
                      <span className="text-[#E2C07D]">{animal.specimenCode}</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-slate-400">
                        <span>{animal.classOrder}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#2DD4BF]">{animal.depthRange}</span>
                      </div>

                      <h3 className="font-display mt-2.5 text-2xl font-bold italic text-[#F1EFEA] transition-colors group-hover:text-[#E2C07D] lg:text-3xl">
                        {animal.scientificName}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-300">
                        {animal.commonName}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {animal.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-slate-400 truncate max-w-[180px]">
                        {animal.habitat}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#E2C07D] whitespace-nowrap shrink-0 transition-transform duration-200 group-hover:translate-x-1">
                        <span>Inspect Specimen</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
