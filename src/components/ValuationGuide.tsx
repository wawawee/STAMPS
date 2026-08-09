import React from 'react';
import { BookOpen, ShieldCheck, Award, CheckCircle2 } from 'lucide-react';

export const ValuationGuide: React.FC = () => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto font-serif">
      
      {/* Guide Header Banner */}
      <div className="bg-[#F8F6F1] border border-[#1A1A1A] p-8 sm:p-10 text-[#1A1A1A] shadow-xs">
        <div className="flex items-center gap-3 mb-3">
          <BookOpen className="w-6 h-6 text-[#C5A059]" />
          <h2 className="text-3xl sm:text-4xl font-light text-[#1A1A1A] tracking-tight">
            Philatelic Valuation <span className="italic text-[#C5A059]">& Appraisal Journal</span>
          </h2>
        </div>
        <p className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed max-w-3xl">
          An authoritative reference guide detailing how stamp realizations are evaluated by international auctioneers, catalog publishers (Scott, Stanley Gibbons, Michel, Yvert & Tellier), and certified estate appraisers.
        </p>
      </div>

      {/* Grid of Key Educational Concepts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
        
        {/* Concept 1: Condition Grades */}
        <div className="bg-[#F8F6F1] p-6 border border-[#1A1A1A] space-y-4">
          <div className="border-b border-[#1A1A1A] pb-3">
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A] flex items-center gap-2">
              <Award className="w-4 h-4 text-[#C5A059]" />
              <span>1. Condition & Gum Grading</span>
            </h3>
            <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">Preservation Standards</p>
          </div>

          <ul className="text-xs text-stone-700 space-y-3 font-sans">
            <li className="bg-[#FDFCF8] p-3 border border-[#1A1A1A]/20">
              <strong className="text-[#1A1A1A] uppercase tracking-wider text-[10px] block mb-0.5 font-bold">MNH (Mint Never Hinged)</strong>
              <span>100% original gum intact on back, never mounted with paper hinges. Commands maximum market premium.</span>
            </li>
            <li className="bg-[#FDFCF8] p-3 border border-[#1A1A1A]/20">
              <strong className="text-[#1A1A1A] uppercase tracking-wider text-[10px] block mb-0.5 font-bold">MH / MLH (Mint Hinged / Lightly Hinged)</strong>
              <span>Original gum present but showing minor trace or mark from a paper mounting hinge.</span>
            </li>
            <li className="bg-[#FDFCF8] p-3 border border-[#1A1A1A]/20">
              <strong className="text-[#1A1A1A] uppercase tracking-wider text-[10px] block mb-0.5 font-bold">Used / Postally Canceled</strong>
              <span>Genuinely passed through the postal system. Clear, dated town cancellations add value for postmark specialists.</span>
            </li>
            <li className="bg-[#FDFCF8] p-3 border border-[#1A1A1A]/20">
              <strong className="text-[#1A1A1A] uppercase tracking-wider text-[10px] block mb-0.5 font-bold">CTO (Canceled to Order)</strong>
              <span>Mass-printed by state postal agencies (common in USSR, Hungary, DDR) with neat pre-printed cancels for collectors.</span>
            </li>
          </ul>
        </div>

        {/* Concept 2: Factors Determining Market Price */}
        <div className="bg-[#F8F6F1] p-6 border border-[#1A1A1A] space-y-4">
          <div className="border-b border-[#1A1A1A] pb-3">
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              <span>2. Value Determination Factors</span>
            </h3>
            <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">Auction Pricing Metrics</p>
          </div>

          <div className="space-y-3 text-xs text-stone-700 font-sans">
            <div className="p-3 bg-[#FDFCF8] border border-[#1A1A1A]/20">
              <strong className="text-[#1A1A1A] uppercase tracking-wider text-[10px] block mb-0.5 font-bold">1. Print Run & Mintage Scarcity</strong>
              <span>Low emission numbers or limited commemorative runs increase worldwide collector demand.</span>
            </div>
            <div className="p-3 bg-[#FDFCF8] border border-[#1A1A1A]/20">
              <strong className="text-[#1A1A1A] uppercase tracking-wider text-[10px] block mb-0.5 font-bold">2. Perforations & Margin Centering</strong>
              <span>Well-centered designs with crisp, undamaged perforation teeth achieve higher catalog multiples.</span>
            </div>
            <div className="p-3 bg-[#FDFCF8] border border-[#1A1A1A]/20">
              <strong className="text-[#1A1A1A] uppercase tracking-wider text-[10px] block mb-0.5 font-bold">3. Errors & Overprints</strong>
              <span>Inverted centers, color shifts, plate flaws, and rare surcharge overprints multiply value exponentially.</span>
            </div>
            <div className="p-3 bg-[#FDFCF8] border border-[#1A1A1A]/20">
              <strong className="text-[#1A1A1A] uppercase tracking-wider text-[10px] block mb-0.5 font-bold">4. Topical Collector Popularity</strong>
              <span>Astrophilately (Space Race), Olympics, Chess, Aviation, and Royalty maintain reliable demand.</span>
            </div>
          </div>
        </div>

      </div>

      {/* Preservation & Mounting Tips */}
      <div className="bg-[#F8F6F1] p-6 border border-[#1A1A1A] space-y-4 font-sans">
        <div className="border-b border-[#1A1A1A] pb-3">
          <h3 className="font-serif text-xl font-bold text-[#1A1A1A] flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
            <span>Archive Storage & Conservation Protocol</span>
          </h3>
          <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">Preservation Guidelines</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="bg-[#FDFCF8] p-4 border border-[#1A1A1A]/20 space-y-1">
            <strong className="text-[#1A1A1A] uppercase tracking-wider text-[10px] block font-bold">Acid-Free Stockbooks</strong>
            <p className="text-stone-600 leading-relaxed">Always use archival, acid-free album pages with clear glassine or plastic strips to prevent paper discoloration.</p>
          </div>
          <div className="bg-[#FDFCF8] p-4 border border-[#1A1A1A]/20 space-y-1">
            <strong className="text-[#1A1A1A] uppercase tracking-wider text-[10px] block font-bold">Humidity & Climate Control</strong>
            <p className="text-stone-600 leading-relaxed">Store albums upright in cool, dry environments. Avoid extreme humidity to prevent stamp gum from fusing to pages.</p>
          </div>
          <div className="bg-[#FDFCF8] p-4 border border-[#1A1A1A]/20 space-y-1">
            <strong className="text-[#1A1A1A] uppercase tracking-wider text-[10px] block font-bold">Philatelic Tweezers</strong>
            <p className="text-stone-600 leading-relaxed">Never touch valuable unmounted stamps directly with fingers. Use spade-tip metal tweezers to prevent oil transfer.</p>
          </div>
        </div>
      </div>

    </div>
  );
};
