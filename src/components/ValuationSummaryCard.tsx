import React from 'react';
import { Award, Info, AlertTriangle, TrendingUp, CheckCircle, ShieldCheck, DollarSign, Globe, PieChart } from 'lucide-react';
import { CollectionStats } from '../types';
import { HistoricalPriceChart } from './HistoricalPriceChart';

interface ValuationSummaryCardProps {
  stats: CollectionStats;
  onNavigateToCatalog: () => void;
  onNavigateToScanner: () => void;
}

export const ValuationSummaryCard: React.FC<ValuationSummaryCardProps> = ({
  stats,
  onNavigateToCatalog,
  onNavigateToScanner,
}) => {
  return (
    <div className="space-y-8 font-serif">
      
      {/* Primary Hero Valuation Banner - Editorial Style */}
      <div className="bg-[#F8F6F1] border border-[#1A1A1A] p-8 sm:p-10 relative overflow-hidden shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 relative z-10">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-sans font-bold text-[#C5A059] border-b border-[#C5A059] pb-1">
              <Award className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Certified Philatelic Appraisal Analysis</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-light font-serif text-[#1A1A1A] tracking-tight leading-tight">
              Collection Valuation <span className="italic font-normal text-[#C5A059]">& Report</span>
            </h2>
            
            <p className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
              Photographic catalog analysis across 19 album stock pages (~416 stamps). Featuring 1940s–1970s used and postally canceled (CTO) issues from USSR, Norway, Hungary, Sweden, Finland, DDR, and Middle Eastern Trucial States.
            </p>
          </div>

          <div className="border-t lg:border-t-0 lg:border-l border-[#1A1A1A] pt-6 lg:pt-0 lg:pl-10 flex flex-col items-start lg:items-end shrink-0">
            <span className="text-[10px] uppercase font-sans font-bold tracking-[0.25em] text-stone-400">Current Valuation Range</span>
            <div className="text-4xl sm:text-6xl font-light tracking-tighter text-[#1A1A1A] my-2">
              ${stats.estimatedTotalValueLow.toFixed(0)}–${stats.estimatedTotalValueHigh.toFixed(0)} <span className="text-xl italic text-[#C5A059]">USD</span>
            </div>
            <div className="font-sans text-[11px] uppercase tracking-wider text-stone-500 mt-1 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Bulk Auction Estimate: $20.00 – $40.00</span>
            </div>
            <div className="font-sans text-[11px] uppercase tracking-wider text-stone-500 flex items-center gap-1.5 mt-0.5">
              <DollarSign className="w-3.5 h-3.5 text-[#1A1A1A]" />
              <span>Itemized Retail Realization: $30.00 – $70.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Key Findings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
        
        {/* Card 1: Key Value Drivers */}
        <div className="bg-[#F8F6F1] p-6 border border-[#1A1A1A] space-y-4">
          <div className="border-b border-[#1A1A1A] pb-3">
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">Key Value Drivers</h3>
            <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">Highlight Specimens</p>
          </div>
          <ul className="text-xs text-stone-700 space-y-2.5 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#C5A059] font-bold">•</span>
              <span><strong className="text-[#1A1A1A] font-semibold">1958 USSR Postal Jubilee:</strong> 100 Years of Russian Stamps depicting postal transport history (Troika, train, steamship, plane).</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#C5A059] font-bold">•</span>
              <span><strong className="text-[#1A1A1A] font-semibold">Norway Posthorn Series:</strong> Extensive run of classic Posthorn definitives with authentic town cancellations (Oslo, Bergen).</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#C5A059] font-bold">•</span>
              <span><strong className="text-[#1A1A1A] font-semibold">1959 Hungary Lunik 2:</strong> Moon probe overprint with landing timestamp (22h 02m 34s).</span>
            </li>
          </ul>
        </div>

        {/* Card 2: Rarity & Condition Factors */}
        <div className="bg-[#F8F6F1] p-6 border border-[#1A1A1A] space-y-4">
          <div className="border-b border-[#1A1A1A] pb-3">
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">Condition Grade</h3>
            <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">Preservation & Gum</p>
          </div>
          <ul className="text-xs text-stone-700 space-y-2.5 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#C5A059] font-bold">•</span>
              <span><strong className="text-[#1A1A1A] font-semibold">Mounting:</strong> Neatly organized on archival album stock sheets with protective plastic mounts.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#C5A059] font-bold">•</span>
              <span><strong className="text-[#1A1A1A] font-semibold">Cancellations:</strong> High proportion of postally canceled items and Eastern Bloc CTOs (Canceled To Order).</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#C5A059] font-bold">•</span>
              <span><strong className="text-[#1A1A1A] font-semibold">Perforations:</strong> Crisp margins without visible tearing or severe thinning.</span>
            </li>
          </ul>
        </div>

        {/* Card 3: Philatelic Market Reality */}
        <div className="bg-[#F8F6F1] p-6 border border-[#1A1A1A] space-y-4">
          <div className="border-b border-[#1A1A1A] pb-3">
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">Market Demand</h3>
            <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">Collector Liquidity</p>
          </div>
          <ul className="text-xs text-stone-700 space-y-2.5 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#C5A059] font-bold">•</span>
              <span><strong className="text-[#1A1A1A] font-semibold">Astrophilately:</strong> Strong worldwide interest in Soviet, Polish, and Hungarian space exploration issues.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#C5A059] font-bold">•</span>
              <span><strong className="text-[#1A1A1A] font-semibold">Nordic Specialists:</strong> Steady demand for Norwegian Posthorns and Finnish/Swedish watermarks.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#C5A059] font-bold">•</span>
              <span><strong className="text-[#1A1A1A] font-semibold">Thematic Topicals:</strong> Olympics, animals, and chess retain reliable appeal.</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Historical Price Trends Chart */}
      <HistoricalPriceChart />

      {/* Breakdown Charts & Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-sans">
        
        {/* Country Breakdown Table */}
        <div className="bg-[#F8F6F1] p-6 border border-[#1A1A1A] space-y-4">
          <div className="flex items-baseline justify-between border-b border-[#1A1A1A] pb-3">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">Regional Distribution</h3>
              <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">6 Primary Issuing Territories</p>
            </div>
            <span className="text-xs font-serif italic text-[#C5A059]">416 Total Stamps</span>
          </div>

          <div className="space-y-4 pt-1">
            {stats.topCountries.map((c, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs text-[#1A1A1A] font-semibold">
                  <span>{c.name}</span>
                  <span className="font-mono text-stone-500">~{c.count} ({c.percentage.toFixed(1)}%)</span>
                </div>
                <div className="w-full bg-stone-200 h-1.5 relative overflow-hidden">
                  <div
                    className="bg-[#C5A059] h-full transition-all duration-500"
                    style={{ width: `${c.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Breakdown Table */}
        <div className="bg-[#F8F6F1] p-6 border border-[#1A1A1A] space-y-4">
          <div className="flex items-baseline justify-between border-b border-[#1A1A1A] pb-3">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">Thematic Composition</h3>
              <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">7 Major Philatelic Topics</p>
            </div>
            <span className="text-xs font-serif italic text-[#C5A059]">Topical Analysis</span>
          </div>

          <div className="space-y-2.5 pt-1">
            {stats.categoryBreakdown.map((cat, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs py-1.5 border-b border-stone-200">
                <span className="text-[#1A1A1A] font-medium">{cat.category}</span>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-stone-500">~{cat.count} items</span>
                  <span className="font-mono font-bold text-[#C5A059] w-10 text-right">
                    {((cat.count / stats.totalStampsEstimated) * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Disclaimers & Action Banner */}
      <div className="bg-[#FDFCF8] border border-[#1A1A1A] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 font-sans">
        <div className="flex items-start gap-3 max-w-2xl">
          <AlertTriangle className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
          <p className="text-xs text-stone-600 leading-relaxed">
            <strong className="text-[#1A1A1A]">Valuation Protocol Note:</strong> Figures reflect generalized market estimates based on photographic evaluation. Final realization prices depend on physical inspection of paper watermarks, gum integrity (MNH vs MH), exact cancellation dates, perforation counts, and expert certificate authentication.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onNavigateToCatalog}
            className="px-6 py-3 bg-[#1A1A1A] hover:bg-[#C5A059] text-[#FDFCF8] text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors"
          >
            Explore Archive
          </button>
          <button
            onClick={onNavigateToScanner}
            className="px-6 py-3 bg-[#F8F6F1] hover:bg-stone-200 text-[#1A1A1A] text-[10px] uppercase tracking-[0.2em] font-semibold border border-[#1A1A1A] transition-colors"
          >
            Scan Specimen
          </button>
        </div>
      </div>

    </div>
  );
};
