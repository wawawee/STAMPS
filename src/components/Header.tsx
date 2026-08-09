import React from 'react';
import { Compass, Camera, Sparkles, BookOpen, Layers, Search } from 'lucide-react';

interface HeaderProps {
  activeTab: 'catalog' | 'valuation' | 'scanner' | 'guide';
  setActiveTab: (tab: 'catalog' | 'valuation' | 'scanner' | 'guide') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  totalEstimatedValueLow: number;
  totalEstimatedValueHigh: number;
  totalStampsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  totalEstimatedValueLow,
  totalEstimatedValueHigh,
  totalStampsCount,
}) => {
  return (
    <header className="bg-[#FDFCF8] text-[#1A1A1A] border-b border-[#1A1A1A] sticky top-0 z-30 shadow-xs">
      {/* Top Banner Row */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-5">
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-4">
          
          {/* Brand & Subtitle */}
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-4">
            <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tighter uppercase text-[#1A1A1A]">
              Philatelist<span className="text-[#C5A059] font-normal">&co.</span>
            </h1>
            <div className="h-4 w-px bg-stone-300 hidden sm:block self-center"></div>
            <p className="text-[11px] uppercase tracking-[0.18em] font-sans font-semibold text-stone-500">
              Soviet Space Race & Scandinavian Posthorns Archive
            </p>
          </div>

          {/* Session & Valuation Badge */}
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.18em] font-sans font-semibold">
            <div className="text-right">
              <span className="text-stone-400 block text-[9px]">Est. Realization</span>
              <span className="text-base font-serif font-normal text-[#1A1A1A] tracking-normal">
                ${totalEstimatedValueLow.toFixed(0)}–${totalEstimatedValueHigh.toFixed(0)} <span className="text-xs italic text-[#C5A059]">USD</span>
              </span>
            </div>
            <div className="h-7 w-px bg-[#1A1A1A]/20"></div>
            <div>
              <span className="text-stone-400 block text-[9px]">Archive Scope</span>
              <span className="text-xs text-[#1A1A1A] font-bold">19 Pages (~{totalStampsCount} Stamps)</span>
            </div>
          </div>

        </div>

        {/* Navigation Tabs & Editorial Search Bar */}
        <div className="mt-5 pt-4 border-t border-[#1A1A1A]/15 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <nav className="flex items-center gap-6 overflow-x-auto pb-1 sm:pb-0 text-[10px] uppercase tracking-[0.2em] font-sans font-semibold">
            <button
              onClick={() => setActiveTab('catalog')}
              className={`py-1 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'catalog'
                  ? 'border-[#1A1A1A] text-[#1A1A1A] font-bold'
                  : 'border-transparent text-stone-400 hover:text-[#1A1A1A]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Archive ({19})</span>
            </button>

            <button
              onClick={() => setActiveTab('valuation')}
              className={`py-1 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'valuation'
                  ? 'border-[#1A1A1A] text-[#1A1A1A] font-bold'
                  : 'border-transparent text-stone-400 hover:text-[#1A1A1A]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Valuation Analysis</span>
            </button>

            <button
              onClick={() => setActiveTab('scanner')}
              className={`py-1 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'scanner'
                  ? 'border-[#1A1A1A] text-[#1A1A1A] font-bold'
                  : 'border-transparent text-stone-400 hover:text-[#1A1A1A]'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span className="flex items-center gap-1">
                <span>AI Inspector</span>
                <Sparkles className="w-3 h-3 text-[#C5A059]" />
              </span>
            </button>

            <button
              onClick={() => setActiveTab('guide')}
              className={`py-1 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'guide'
                  ? 'border-[#1A1A1A] text-[#1A1A1A] font-bold'
                  : 'border-transparent text-stone-400 hover:text-[#1A1A1A]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Philately Journal</span>
            </button>
          </nav>

          {/* Search Input */}
          <div className="relative min-w-[220px] sm:min-w-[280px]">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="FILTER COUNTRY, SUBJECT, YEAR..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F8F6F1] text-[#1A1A1A] text-[11px] font-sans uppercase tracking-wider pl-8 pr-8 py-1.5 border border-[#1A1A1A]/30 focus:outline-none focus:border-[#1A1A1A] placeholder-stone-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-[#1A1A1A] text-xs font-bold"
              >
                ✕
              </button>
            )}
          </div>
        </div>

      </div>
    </header>
  );
};
