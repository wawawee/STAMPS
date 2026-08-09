/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { ValuationSummaryCard } from './components/ValuationSummaryCard';
import { StampGrid } from './components/StampGrid';
import { StampDetailModal } from './components/StampDetailModal';
import { AiStampScanner } from './components/AiStampScanner';
import { ValuationGuide } from './components/ValuationGuide';
import { ALBUM_PAGES, INDIVIDUAL_STAMPS, COLLECTION_STATS } from './data/stampsData';
import { AlbumPage, StampItem } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'catalog' | 'valuation' | 'scanner' | 'guide'>('catalog');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPage, setSelectedPage] = useState<AlbumPage | null>(null);
  const [selectedStamp, setSelectedStamp] = useState<StampItem | null>(null);

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1A1A1A] flex flex-col font-sans selection:bg-[#C5A059] selection:text-[#FDFCF8]">
      
      {/* Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalEstimatedValueLow={COLLECTION_STATS.estimatedTotalValueLow}
        totalEstimatedValueHigh={COLLECTION_STATS.estimatedTotalValueHigh}
        totalStampsCount={COLLECTION_STATS.totalStampsEstimated}
      />

      {/* Main Workspace View */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: CATALOG EXPLORER */}
        {activeTab === 'catalog' && (
          <StampGrid
            albumPages={ALBUM_PAGES}
            individualStamps={INDIVIDUAL_STAMPS}
            searchQuery={searchQuery}
            onSelectPage={(page) => setSelectedPage(page)}
            onSelectStamp={(stamp) => setSelectedStamp(stamp)}
          />
        )}

        {/* TAB 2: VALUATION BREAKDOWN DASHBOARD */}
        {activeTab === 'valuation' && (
          <ValuationSummaryCard
            stats={COLLECTION_STATS}
            onNavigateToCatalog={() => setActiveTab('catalog')}
            onNavigateToScanner={() => setActiveTab('scanner')}
          />
        )}

        {/* TAB 3: AI STAMP SCANNER */}
        {activeTab === 'scanner' && <AiStampScanner />}

        {/* TAB 4: PHILATELY GUIDE */}
        {activeTab === 'guide' && <ValuationGuide />}

      </main>

      {/* Detail Inspector Modal */}
      <StampDetailModal
        page={selectedPage}
        stamp={selectedStamp}
        onClose={() => {
          setSelectedPage(null);
          setSelectedStamp(null);
        }}
      />

      {/* Footer */}
      <footer className="border-t border-[#1A1A1A] bg-[#F8F6F1] py-6 text-xs text-stone-500 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 uppercase tracking-widest text-[10px] font-semibold">
          <span>Philatelic Collection Catalog & Archive Inspector</span>
          <span>Powered by Gemini Vision Intelligence</span>
        </div>
      </footer>

    </div>
  );
}
