import React, { useState } from 'react';
import { AlbumPage, StampItem, CountryCode, StampCategory } from '../types';
import { Maximize2, Tag, Layers, Search, Sparkles, Filter } from 'lucide-react';

interface StampGridProps {
  albumPages: AlbumPage[];
  individualStamps: StampItem[];
  searchQuery: string;
  onSelectPage: (page: AlbumPage) => void;
  onSelectStamp: (stamp: StampItem) => void;
}

export const StampGrid: React.FC<StampGridProps> = ({
  albumPages,
  individualStamps,
  searchQuery,
  onSelectPage,
  onSelectStamp,
}) => {
  const [selectedCountry, setSelectedCountry] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'pages' | 'stamps'>('pages');

  // Country options
  const countries = [
    { code: 'ALL', label: 'All Territories' },
    { code: 'USSR', label: 'USSR (СССР)' },
    { code: 'NORWAY', label: 'Norway (Norge)' },
    { code: 'HUNGARY', label: 'Hungary (Magyar)' },
    { code: 'POLAND', label: 'Poland (Polska)' },
    { code: 'SWEDEN', label: 'Sweden (Sverige)' },
    { code: 'FINLAND', label: 'Finland (Suomi)' },
    { code: 'DDR', label: 'East Germany (DDR)' },
    { code: 'GERMANY', label: 'Germany (Third Reich)' },
    { code: 'TRUCIAL_STATES', label: 'Trucial States (Sharjah/Ajman)' },
  ];

  // Category options
  const categories: { label: string; value: string }[] = [
    { label: 'All Themes', value: 'ALL' },
    { label: 'Space & Satellites', value: 'Space & Satellites' },
    { label: 'Posthorn & Royal Definitives', value: 'Posthorn & Royal Definitives' },
    { label: 'Olympics & Sports', value: 'Olympics & Sports' },
    { label: 'Transport & Postal History', value: 'Transport & Postal History' },
    { label: 'Architecture & Monuments', value: 'Architecture & Monuments' },
    { label: 'Flora & Fauna', value: 'Flora & Fauna' },
    { label: 'Historical & Anniversaries', value: 'Historical & Anniversaries' },
  ];

  // Filter pages
  const filteredPages = albumPages.filter((page) => {
    const matchesSearch =
      searchQuery === '' ||
      page.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      page.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      page.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase())) ||
      page.countrySummary.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCountry =
      selectedCountry === 'ALL' ||
      page.countrySummary.some((c) => {
        if (selectedCountry === 'USSR') return c.includes('USSR');
        if (selectedCountry === 'NORWAY') return c.includes('Norway') || c.includes('Norge');
        if (selectedCountry === 'HUNGARY') return c.includes('Hungary') || c.includes('Magyar');
        if (selectedCountry === 'POLAND') return c.includes('Poland');
        if (selectedCountry === 'SWEDEN') return c.includes('Sweden');
        if (selectedCountry === 'FINLAND') return c.includes('Finland');
        if (selectedCountry === 'DDR') return c.includes('DDR');
        if (selectedCountry === 'GERMANY') return c.includes('Germany');
        if (selectedCountry === 'TRUCIAL_STATES') return c.includes('Trucial') || c.includes('Sharjah') || c.includes('Ajman') || c.includes('Fujairah');
        return true;
      });

    const matchesCategory =
      selectedCategory === 'ALL' || page.primaryCategory === selectedCategory;

    return matchesSearch && matchesCountry && matchesCategory;
  });

  // Filter individual stamps
  const filteredStamps = individualStamps.filter((stamp) => {
    const matchesSearch =
      searchQuery === '' ||
      stamp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stamp.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stamp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stamp.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCountry =
      selectedCountry === 'ALL' || stamp.countryCode === selectedCountry;

    const matchesCategory =
      selectedCategory === 'ALL' || stamp.category === selectedCategory;

    return matchesSearch && matchesCountry && matchesCategory;
  });

  return (
    <div className="space-y-6 font-sans">
      
      {/* Editorial Filter Toolbar */}
      <div className="bg-[#F8F6F1] p-5 border border-[#1A1A1A] text-[#1A1A1A] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        {/* Toggle View Mode Buttons */}
        <div className="flex items-center gap-2 border border-[#1A1A1A] p-1 bg-[#FDFCF8]">
          <button
            onClick={() => setViewMode('pages')}
            className={`flex items-center gap-2 px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors ${
              viewMode === 'pages'
                ? 'bg-[#1A1A1A] text-[#FDFCF8]'
                : 'text-stone-500 hover:text-[#1A1A1A]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Archive Folios ({filteredPages.length})</span>
          </button>
          
          <button
            onClick={() => setViewMode('stamps')}
            className={`flex items-center gap-2 px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors ${
              viewMode === 'stamps'
                ? 'bg-[#1A1A1A] text-[#FDFCF8]'
                : 'text-stone-500 hover:text-[#1A1A1A]'
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            <span>Key Specimens ({filteredStamps.length})</span>
          </button>
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-wider font-semibold">
          <div className="flex items-center gap-2 bg-[#FDFCF8] px-3 py-2 border border-[#1A1A1A]/30">
            <Filter className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="text-stone-400 hidden sm:inline">Country:</span>
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="bg-transparent text-[#1A1A1A] font-bold focus:outline-none cursor-pointer"
            >
              {countries.map((c) => (
                <option key={c.code} value={c.code} className="bg-[#FDFCF8] text-[#1A1A1A]">
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 bg-[#FDFCF8] px-3 py-2 border border-[#1A1A1A]/30">
            <span className="text-stone-400 hidden sm:inline">Theme:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent text-[#1A1A1A] font-bold focus:outline-none cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c.value} value={c.value} className="bg-[#FDFCF8] text-[#1A1A1A]">
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          {(selectedCountry !== 'ALL' || selectedCategory !== 'ALL' || searchQuery !== '') && (
            <button
              onClick={() => {
                setSelectedCountry('ALL');
                setSelectedCategory('ALL');
              }}
              className="text-[#C5A059] hover:text-[#1A1A1A] text-[10px] uppercase font-bold tracking-widest border-b border-[#C5A059]"
            >
              Reset Filters
            </button>
          )}
        </div>

      </div>

      {/* Pages View */}
      {viewMode === 'pages' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPages.map((page) => (
            <div
              key={page.id}
              onClick={() => onSelectPage(page)}
              className="bg-[#F8F6F1] border border-[#1A1A1A] hover:border-[#C5A059] transition-all duration-300 group cursor-pointer shadow-xs flex flex-col justify-between"
            >
              {/* Header Ribbon */}
              <div className="p-4 bg-[#FDFCF8] border-b border-[#1A1A1A] flex items-baseline justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-mono font-bold text-[#1A1A1A] border-b border-[#1A1A1A]">
                    FOLIO #{page.id.toString().padStart(2, '0')}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {page.countrySummary.slice(0, 2).map((c, i) => (
                      <span key={i} className="text-[9px] uppercase tracking-widest bg-[#1A1A1A] text-[#FDFCF8] font-bold px-1.5 py-0.5">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="text-sm font-serif italic text-[#C5A059] font-bold">
                  ${page.estimatedPageValueUSD.low.toFixed(0)}–${page.estimatedPageValueUSD.high.toFixed(0)}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div className="p-6 space-y-2">
                <h3 className="text-xl font-serif font-bold text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors leading-snug">
                  {page.title}
                </h3>
                <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                  {page.subtitle}
                </p>
              </div>

              {/* Highlights */}
              <div className="px-6 py-3 bg-[#FDFCF8] border-t border-b border-[#1A1A1A]/10 space-y-1.5">
                <span className="text-[9px] uppercase tracking-[0.2em] text-stone-400 font-bold block">Specimen Highlights:</span>
                <ul className="text-xs text-stone-700 space-y-1">
                  {page.highlights.slice(0, 2).map((item, idx) => (
                    <li key={idx} className="truncate flex items-start gap-2">
                      <span className="text-[#C5A059] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Details */}
              <div className="p-4 bg-[#F8F6F1] flex items-center justify-between text-xs text-stone-500 border-t border-[#1A1A1A]/15">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold">
                    ~{page.stampsCount} stamps
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-stone-400 truncate max-w-[120px]">
                    {page.primaryCategory}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors">
                  <span>Inspect</span>
                  <Maximize2 className="w-3 h-3" />
                </span>
              </div>

            </div>
          ))}

          {filteredPages.length === 0 && (
            <div className="col-span-full bg-[#F8F6F1] p-12 border border-[#1A1A1A] text-center text-stone-600 space-y-4">
              <Search className="w-8 h-8 text-[#C5A059] mx-auto" />
              <p className="text-base font-serif italic text-[#1A1A1A]">No album folios matched your query.</p>
              <button
                onClick={() => {
                  setSelectedCountry('ALL');
                  setSelectedCategory('ALL');
                }}
                className="text-[10px] uppercase tracking-[0.2em] bg-[#1A1A1A] text-[#FDFCF8] font-bold px-4 py-2 transition-colors"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* Individual Featured Stamps View */}
      {viewMode === 'stamps' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredStamps.map((stamp) => (
            <div
              key={stamp.id}
              onClick={() => onSelectStamp(stamp)}
              className="bg-[#F8F6F1] p-5 border border-[#1A1A1A] hover:border-[#C5A059] transition-all cursor-pointer group space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-baseline justify-between border-b border-[#1A1A1A]/15 pb-2">
                  <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A] bg-[#FDFCF8] px-2 py-0.5 border border-[#1A1A1A]/30">
                    {stamp.country}
                  </span>
                  <span className="text-xs font-serif italic font-bold text-[#C5A059]">
                    ${stamp.estimatedValueLowUSD.toFixed(2)}–${stamp.estimatedValueHighUSD.toFixed(2)}
                  </span>
                </div>

                <h4 className="text-base font-serif font-bold text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors leading-tight">
                  {stamp.title}
                </h4>

                <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                  {stamp.description}
                </p>
              </div>

              <div className="pt-2 border-t border-[#1A1A1A]/20 flex items-center justify-between text-[10px] uppercase tracking-wider text-stone-500 font-semibold">
                <span>{stamp.year} • {stamp.denomination}</span>
                <span className="text-[#1A1A1A] font-bold">{stamp.rarityTier}</span>
              </div>
            </div>
          ))}

          {filteredStamps.length === 0 && (
            <div className="col-span-full bg-[#F8F6F1] p-10 border border-[#1A1A1A] text-center text-stone-500">
              <p className="text-sm font-serif italic">No individual stamps match the selected filter.</p>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
