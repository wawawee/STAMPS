import React from 'react';
import { AlbumPage, StampItem } from '../types';
import { X, Award, ShieldCheck } from 'lucide-react';

interface StampDetailModalProps {
  page: AlbumPage | null;
  stamp: StampItem | null;
  onClose: () => void;
  onOpenAiScanWithPrompt?: (promptText: string) => void;
}

export const StampDetailModal: React.FC<StampDetailModalProps> = ({
  page,
  stamp,
  onClose,
  onOpenAiScanWithPrompt,
}) => {
  if (!page && !stamp) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FDFCF8] border border-[#1A1A1A] max-w-3xl w-full text-[#1A1A1A] shadow-2xl overflow-hidden my-8 font-serif">
        
        {/* Header Bar */}
        <div className="p-6 bg-[#F8F6F1] border-b border-[#1A1A1A] flex items-baseline justify-between">
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-[#C5A059]" />
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1A1A1A]">
              {page ? `Archive Folio #${page.id.toString().padStart(2, '0')}: ${page.title}` : stamp?.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#FDFCF8] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto font-sans text-xs sm:text-sm">
          
          {/* Album Page Mode */}
          {page && (
            <div className="space-y-6">
              
              {/* Primary Value Banner */}
              <div className="bg-[#F8F6F1] p-6 border border-[#1A1A1A] flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-stone-400 tracking-[0.2em] block mb-1">Folio Valuation Realization</span>
                  <div className="text-3xl font-serif text-[#1A1A1A]">
                    ${page.estimatedPageValueUSD.low.toFixed(0)}–${page.estimatedPageValueUSD.high.toFixed(0)} <span className="text-base italic text-[#C5A059]">USD</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-wider font-bold">
                  <span className="bg-[#1A1A1A] text-[#FDFCF8] px-3 py-1.5">
                    ~{page.stampsCount} Stamps
                  </span>
                  <span className="bg-[#FDFCF8] text-[#1A1A1A] px-3 py-1.5 border border-[#1A1A1A]">
                    {page.primaryCategory}
                  </span>
                </div>
              </div>

              {/* Summary Subtitle */}
              <div className="space-y-1">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C5A059]">Philatelic Scope & Background</h4>
                <p className="text-stone-700 text-sm leading-relaxed">{page.subtitle}</p>
              </div>

              {/* Highlights Checklist */}
              <div className="bg-[#F8F6F1] p-6 border border-[#1A1A1A]/20 space-y-3">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]">Key Cataloged Specimens & Postmarks</h4>
                <ul className="space-y-2 text-xs text-stone-700 font-sans">
                  {page.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-[#C5A059] font-bold">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Country Badges */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 block">Postal Issuing Authorities:</span>
                <div className="flex flex-wrap gap-2">
                  {page.countrySummary.map((c, i) => (
                    <span key={i} className="bg-[#FDFCF8] text-[#1A1A1A] text-[10px] uppercase tracking-widest px-3 py-1 border border-[#1A1A1A] font-bold">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Expert Philatelist Notes */}
              <div className="p-5 bg-[#F8F6F1] border-l-2 border-[#C5A059] border border-[#1A1A1A]/10 text-stone-700 space-y-2 font-serif">
                <div className="flex items-center gap-2 text-[#1A1A1A] font-bold text-sm">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                  <span>Curator Appraisal Notes</span>
                </div>
                <p className="leading-relaxed text-xs sm:text-sm italic">{page.notes}</p>
              </div>

            </div>
          )}

          {/* Individual Stamp Mode */}
          {stamp && (
            <div className="space-y-6">
              
              <div className="bg-[#F8F6F1] p-6 border border-[#1A1A1A] flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400">{stamp.country} • {stamp.year}</div>
                  <div className="text-2xl font-serif font-bold text-[#1A1A1A] mt-1">{stamp.title}</div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 block">Est. Market Realization</span>
                  <div className="text-2xl font-serif text-[#C5A059] font-bold">
                    ${stamp.estimatedValueLowUSD.toFixed(2)}–${stamp.estimatedValueHighUSD.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs uppercase tracking-wider font-semibold">
                <div className="bg-[#F8F6F1] p-3 border border-[#1A1A1A]/20">
                  <span className="text-stone-400 block text-[9px]">Face Value</span>
                  <span className="text-[#1A1A1A] font-bold">{stamp.denomination}</span>
                </div>
                <div className="bg-[#F8F6F1] p-3 border border-[#1A1A1A]/20">
                  <span className="text-stone-400 block text-[9px]">Condition</span>
                  <span className="text-[#1A1A1A] font-bold">{stamp.condition}</span>
                </div>
                <div className="bg-[#F8F6F1] p-3 border border-[#1A1A1A]/20">
                  <span className="text-stone-400 block text-[9px]">Rarity Grade</span>
                  <span className="text-[#C5A059] font-bold">{stamp.rarityTier}</span>
                </div>
                <div className="bg-[#F8F6F1] p-3 border border-[#1A1A1A]/20">
                  <span className="text-stone-400 block text-[9px]">Category</span>
                  <span className="text-[#1A1A1A] font-bold truncate block">{stamp.category}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C5A059]">Description & Motif</h4>
                <p className="text-stone-700 leading-relaxed text-xs sm:text-sm font-sans">{stamp.description}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C5A059]">Historical & Philatelic Significance</h4>
                <p className="text-stone-700 leading-relaxed text-xs sm:text-sm font-sans">{stamp.historicalContext}</p>
              </div>

              {stamp.postmarkInfo && (
                <div className="p-4 bg-[#F8F6F1] border border-[#1A1A1A]/20 text-xs font-sans">
                  <strong className="text-[#1A1A1A] uppercase tracking-wider block text-[10px] mb-1">Cancellation / Postmark:</strong> 
                  <span className="text-stone-700">{stamp.postmarkInfo}</span>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-6 bg-[#F8F6F1] border-t border-[#1A1A1A] flex items-center justify-between font-sans">
          <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-bold">
            ARCHIVE REF: {page ? `FOLIO-${page.id}` : stamp?.id}
          </span>

          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#C5A059] text-[#FDFCF8] text-[10px] uppercase tracking-[0.2em] font-bold transition-colors"
          >
            Close Inspector
          </button>
        </div>

      </div>
    </div>
  );
};
