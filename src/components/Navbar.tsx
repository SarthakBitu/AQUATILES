import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AquaticLogo } from './AquaticLogo';
import { ArchiveTab } from './ArchiveTabsSection';

interface NavbarProps {
  onSelectArchiveTab: (tab: ArchiveTab) => void;
}

interface NavLinkItem {
  id: string;
  label: string;
  archiveTab?: ArchiveTab;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'discover', label: 'Discover' },
  { id: 'fauna', label: 'Fauna' },
  { id: 'expedition', label: 'Expedition' },
  { id: 'archive', label: 'Research', archiveTab: 'research' },
  { id: 'archive', label: 'Journal', archiveTab: 'journal' },
];

export const Navbar: React.FC<NavbarProps> = ({ onSelectArchiveTab }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);

      const sectionIds = ['discover', 'fauna', 'expedition', 'archive'];
      const offsets = sectionIds.map((id) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id, top: Math.abs(rect.top - 140) };
      });

      if (window.scrollY < 240) {
        setActiveSection('hero');
      } else {
        offsets.sort((a, b) => a.top - b.top);
        if (offsets[0] && offsets[0].top < 900) {
          setActiveSection(offsets[0].id);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (link: NavLinkItem) => {
    setMobileOpen(false);
    if (link.archiveTab) {
      onSelectArchiveTab(link.archiveTab);
    }
    const el = document.getElementById(link.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#E2C07D]/15 bg-[#03080B]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#03080B]/85 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 lg:h-18 lg:px-12">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate({ id: 'hero', label: 'Home' });
            }}
            className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
            aria-label="Aquatilis Home"
          >
            <AquaticLogo />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id && !link.archiveTab;
              return (
                <a
                  key={link.label}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(link);
                  }}
                  className={`relative py-2 font-mono-tech text-[11px] font-normal tracking-[0.2em] uppercase whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D] ${
                    isActive ? 'text-[#E2C07D]' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-px bg-[#E2C07D] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate({ id: 'archive', label: 'Fact Badges', archiveTab: 'fact-badges' })}
              className="hidden sm:inline-flex items-center justify-center border border-[#E2C07D]/55 bg-[#E2C07D]/10 px-5 py-2 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#F5E1B8] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#E2C07D] hover:bg-[#E2C07D]/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
            >
              Fact Badges
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-slate-200 transition-colors hover:border-[#E2C07D]/50 hover:text-[#E2C07D] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#03080B]/98 px-6 pb-10 pt-24 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.label}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(link);
                  }}
                  className="flex items-center justify-between py-5 font-display text-3xl font-bold uppercase text-[#F1EFEA] hover:text-[#E2C07D]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono-tech text-xs text-[#2DD4BF]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={() =>
                  handleNavigate({ id: 'archive', label: 'Fact Badges', archiveTab: 'fact-badges' })
                }
                className="w-full border border-[#E2C07D]/60 bg-[#E2C07D]/15 py-3.5 font-mono-tech text-xs tracking-[0.2em] uppercase text-[#F5E1B8]"
              >
                Aquatilis Fact Badges
              </button>
              <p className="font-mono-tech text-xs text-slate-400">
                36°48&apos;N · 122°02&apos;W · Expedition No. 001
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
