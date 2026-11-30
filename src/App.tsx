/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Creature, DEEP_SEA_FAUNA } from './data/aquatilisData';
import { useUnderwaterAudio } from './hooks/useUnderwaterAudio';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { MarineParticles } from './components/MarineParticles';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MissionSection } from './components/MissionSection';
import { FaunaDirectorySection } from './components/FaunaDirectorySection';
import { CreatureModal } from './components/CreatureModal';
import { ExpeditionSection } from './components/ExpeditionSection';
import { ArchiveTab, ArchiveTabsSection } from './components/ArchiveTabsSection';
import { ClosingSection } from './components/ClosingSection';

export default function App() {
  const [selectedSpecimen, setSelectedSpecimen] = useState<Creature | null>(null);
  const [archiveTab, setArchiveTab] = useState<ArchiveTab>('research');
  const { isPlaying, toggleAudio } = useUnderwaterAudio();

  return (
    <div className="relative min-h-screen bg-[#03080B] text-[#F1EFEA]">
      <Preloader />
      <CustomCursor />
      <MarineParticles />
      <Navbar onSelectArchiveTab={setArchiveTab} />

      <main>
        <HeroSection audioPlaying={isPlaying} onToggleAudio={toggleAudio} />
        <MissionSection />
        <FaunaDirectorySection onSelectFauna={setSelectedSpecimen} />
        <ExpeditionSection onSelectCreature={setSelectedSpecimen} />
        <ArchiveTabsSection
          activeTab={archiveTab}
          onChangeTab={setArchiveTab}
          onSelectCreature={setSelectedSpecimen}
        />
      </main>

      <ClosingSection onSelectArchiveTab={setArchiveTab} />

      {/* Unobtrusive Desktop Ambient Soundscape Control */}
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isPlaying ? 'Mute ambient hydrophone audio' : 'Play ambient hydrophone audio'}
        aria-pressed={isPlaying}
        className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 border border-white/15 bg-[#03080B]/85 px-4 py-2.5 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-slate-300 backdrop-blur-md transition-colors hover:border-[#E2C07D]/55 hover:text-[#E2C07D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
      >
        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5 text-[#2DD4BF]" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-slate-400" />
        )}
        <span>{isPlaying ? 'Audio On' : 'Audio Off'}</span>
      </button>

      {/* Full-Screen Specimen Modal */}
      <CreatureModal
        creature={selectedSpecimen}
        collection={DEEP_SEA_FAUNA}
        onClose={() => setSelectedSpecimen(null)}
        onSelectCreature={setSelectedSpecimen}
      />
    </div>
  );
}
