import React, { useState, useRef } from 'react';
import { Camera, Upload, Sparkles, AlertCircle, RefreshCw, Award, Info } from 'lucide-react';

export const AiStampScanner: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 15 * 1024 * 1024) {
      setError("Please select an image smaller than 15MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImage(reader.result as string);
      setAnalysisResult(null);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/identify-stamp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: selectedImage,
          mimeType: 'image/jpeg',
          prompt: `Perform an expert philatelic assessment of this stamp image:
1. Identify Country, Denomination, Year/Era, and Main Subject/Topic.
2. Examine postmarks, cancels, perforations, and condition.
3. Provide estimated market value range (USD) and valuation factors.
4. Highlight notable historical or collector interest.`
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to identify stamp.');
      }

      setAnalysisResult(data.result);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error communicating with Gemini AI vision service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 font-serif">
      
      {/* AI Scanner Banner */}
      <div className="bg-[#F8F6F1] border border-[#1A1A1A] p-8 sm:p-10 text-[#1A1A1A] shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-baseline justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[10px] uppercase font-sans font-bold tracking-[0.25em] text-[#C5A059] border-b border-[#C5A059] pb-0.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Gemini Vision AI Engine</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#1A1A1A]">
              AI Philatelic Inspector <span className="italic font-normal text-[#C5A059]">& Valuer</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
              Upload a high-resolution photo or scan of any postage stamp, envelope cover, or album stock sheet. Gemini AI will automatically identify issuing territories, release years, postmark cancellations, and estimated market realizations.
            </p>
          </div>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-3.5 bg-[#1A1A1A] hover:bg-[#C5A059] text-[#FDFCF8] font-sans font-semibold text-[10px] uppercase tracking-[0.2em] transition-colors flex items-center gap-2 shrink-0"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Specimen Photo</span>
          </button>
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
        </div>
      </div>

      {/* Main Scanner Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-sans">
        
        {/* Left Column: Image Upload & Preview */}
        <div className="bg-[#F8F6F1] p-6 border border-[#1A1A1A] space-y-4">
          <div className="border-b border-[#1A1A1A] pb-3 flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A] flex items-center gap-2">
              <Camera className="w-4 h-4 text-[#C5A059]" />
              <span>Specimen Preview</span>
            </h3>
            <span className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">Image Controls</span>
          </div>

          {!selectedImage ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border border-dashed border-[#1A1A1A]/40 p-12 text-center hover:border-[#1A1A1A] cursor-pointer transition-colors bg-[#FDFCF8] space-y-3"
            >
              <div className="w-12 h-12 rounded-full border border-[#1A1A1A] text-[#1A1A1A] flex items-center justify-center mx-auto">
                <Upload className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-serif font-bold text-[#1A1A1A]">Click or Drag Image to Upload</p>
                <p className="text-[10px] uppercase tracking-wider text-stone-500">JPG, PNG, WEBP (Up to 15MB)</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative border border-[#1A1A1A] bg-[#FDFCF8] max-h-[380px] flex items-center justify-center p-3">
                <img
                  src={selectedImage}
                  alt="Uploaded Stamp Specimen"
                  className="max-h-[350px] w-auto object-contain shadow-xs"
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={analyzeImage}
                  disabled={loading}
                  className="flex-1 py-3 bg-[#1A1A1A] hover:bg-[#C5A059] disabled:bg-stone-300 text-[#FDFCF8] disabled:text-stone-500 text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Examining Inscriptions...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>Identify & Appraise Specimen</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    setSelectedImage(null);
                    setAnalysisResult(null);
                  }}
                  className="px-4 py-3 bg-[#FDFCF8] hover:bg-stone-200 text-[#1A1A1A] text-[10px] uppercase tracking-[0.2em] font-semibold border border-[#1A1A1A] transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-50 border border-red-800 text-red-900 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Right Column: AI Analysis Output */}
        <div className="bg-[#F8F6F1] p-6 border border-[#1A1A1A] space-y-4 flex flex-col justify-between">
          <div>
            <div className="border-b border-[#1A1A1A] pb-3 flex items-center justify-between mb-4">
              <h3 className="font-serif text-lg font-bold text-[#1A1A1A] flex items-center gap-2">
                <Award className="w-4 h-4 text-[#C5A059]" />
                <span>Identification Report</span>
              </h3>
              <span className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">Gemini Output</span>
            </div>

            {!analysisResult && !loading && (
              <div className="bg-[#FDFCF8] border border-[#1A1A1A]/20 p-10 text-center text-stone-500 text-xs space-y-2">
                <Info className="w-6 h-6 text-[#C5A059] mx-auto" />
                <p className="font-serif italic text-sm text-[#1A1A1A]">Upload an image on the left and click <strong>"Identify & Appraise Specimen"</strong> to generate a detailed report.</p>
              </div>
            )}

            {loading && (
              <div className="bg-[#FDFCF8] border border-[#1A1A1A]/30 p-10 text-center text-[#1A1A1A] text-xs space-y-3">
                <RefreshCw className="w-8 h-8 text-[#C5A059] animate-spin mx-auto" />
                <p className="font-mono text-[11px] uppercase tracking-wider text-stone-600">Cross-referencing catalog archives, postmark markings, and historical auction records...</p>
              </div>
            )}

            {analysisResult && !loading && (
              <div className="bg-[#FDFCF8] p-5 border border-[#1A1A1A] text-xs text-stone-800 space-y-3 max-h-[420px] overflow-y-auto leading-relaxed font-sans">
                <div className="whitespace-pre-wrap space-y-2 text-stone-800">
                  {analysisResult}
                </div>
              </div>
            )}
          </div>

          <div className="p-3 bg-[#FDFCF8] border border-[#1A1A1A]/20 text-[10px] uppercase tracking-wider text-stone-500 font-semibold">
            <strong>Inspection Tip:</strong> Ensure close-up lighting on postmark dates and perforations for maximum valuation precision.
          </div>
        </div>

      </div>

    </div>
  );
};
