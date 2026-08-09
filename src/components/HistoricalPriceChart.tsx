import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { TrendingUp, Filter, Sparkles, RefreshCw } from 'lucide-react';

interface CategorySeries {
  id: string;
  name: string;
  color: string;
  defaultVisible: boolean;
}

const CATEGORIES: CategorySeries[] = [
  { id: 'space', name: 'Space & Satellites', color: '#C5A059', defaultVisible: true },
  { id: 'transport', name: 'Transport & Postal History', color: '#2C4A6F', defaultVisible: true },
  { id: 'olympics', name: 'Olympics & Sports', color: '#A64B2A', defaultVisible: true },
  { id: 'posthorn', name: 'Posthorn & Definitives', color: '#4A6B53', defaultVisible: true },
  { id: 'history', name: 'Historical & Anniversaries', color: '#6A3B7B', defaultVisible: false },
  { id: 'fauna', name: 'Flora & Fauna', color: '#B27C38', defaultVisible: false },
];

const HISTORICAL_DATA = [
  { year: '2012', space: 2.10, transport: 1.60, olympics: 1.80, posthorn: 1.20, history: 1.50, fauna: 1.00 },
  { year: '2014', space: 2.50, transport: 1.85, olympics: 2.00, posthorn: 1.30, history: 1.70, fauna: 1.10 },
  { year: '2016', space: 3.10, transport: 2.20, olympics: 2.30, posthorn: 1.45, history: 2.00, fauna: 1.25 },
  { year: '2018', space: 3.80, transport: 2.70, olympics: 2.75, posthorn: 1.65, history: 2.35, fauna: 1.45 },
  { year: '2020', space: 4.60, transport: 3.30, olympics: 3.20, posthorn: 1.90, history: 2.80, fauna: 1.70 },
  { year: '2022', space: 5.90, transport: 4.10, olympics: 3.85, posthorn: 2.25, history: 3.40, fauna: 2.05 },
  { year: '2024', space: 7.20, transport: 5.10, olympics: 4.60, posthorn: 2.65, history: 4.10, fauna: 2.45 },
  { year: '2026', space: 8.80, transport: 6.30, olympics: 5.40, posthorn: 3.15, history: 4.85, fauna: 2.90 },
];

export const HistoricalPriceChart: React.FC = () => {
  const [visibleCategories, setVisibleCategories] = useState<Record<string, boolean>>({
    space: true,
    transport: true,
    olympics: true,
    posthorn: true,
    history: false,
    fauna: false,
  });

  const [metricMode, setMetricMode] = useState<'value' | 'index'>('value');

  const toggleCategory = (id: string) => {
    setVisibleCategories((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const selectAll = () => {
    const all: Record<string, boolean> = {};
    CATEGORIES.forEach((c) => (all[c.id] = true));
    setVisibleCategories(all);
  };

  const selectPrimary = () => {
    setVisibleCategories({
      space: true,
      transport: true,
      olympics: true,
      posthorn: true,
      history: false,
      fauna: false,
    });
  };

  // Convert values to index % relative to 2012 baseline if metricMode === 'index'
  const chartData = HISTORICAL_DATA.map((item) => {
    if (metricMode === 'value') return item;
    
    const baseline = HISTORICAL_DATA[0];
    return {
      year: item.year,
      space: Number(((item.space / baseline.space) * 100).toFixed(1)),
      transport: Number(((item.transport / baseline.transport) * 100).toFixed(1)),
      olympics: Number(((item.olympics / baseline.olympics) * 100).toFixed(1)),
      posthorn: Number(((item.posthorn / baseline.posthorn) * 100).toFixed(1)),
      history: Number(((item.history / baseline.history) * 100).toFixed(1)),
      fauna: Number(((item.fauna / baseline.fauna) * 100).toFixed(1)),
    };
  });

  const activeCount = Object.values(visibleCategories).filter(Boolean).length;

  return (
    <div className="bg-[#F8F6F1] border border-[#1A1A1A] p-6 sm:p-8 space-y-6 font-sans">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-[#1A1A1A] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">
            <TrendingUp className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Philatelic Market Indices (2012–2026)</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#1A1A1A] tracking-tight">
            Historical Category Price <span className="italic font-normal text-[#C5A059]">Trends</span>
          </h3>
          <p className="text-xs text-stone-600 max-w-xl leading-relaxed font-serif">
            Auction realization history and catalog value progression across key topical categories in international markets.
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1 bg-[#FDFCF8] border border-[#1A1A1A] p-1 shrink-0 self-start sm:self-auto">
          <button
            onClick={() => setMetricMode('value')}
            className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold transition-colors ${
              metricMode === 'value'
                ? 'bg-[#1A1A1A] text-[#FDFCF8]'
                : 'text-stone-600 hover:text-[#1A1A1A]'
            }`}
          >
            Avg Price ($ USD)
          </button>
          <button
            onClick={() => setMetricMode('index')}
            className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold transition-colors ${
              metricMode === 'index'
                ? 'bg-[#1A1A1A] text-[#FDFCF8]'
                : 'text-stone-600 hover:text-[#1A1A1A]'
            }`}
          >
            Growth Index (2012=100)
          </button>
        </div>
      </div>

      {/* Category Selection Filter Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-stone-500 font-bold">
          <span className="flex items-center gap-1.5">
            <Filter className="w-3 h-3 text-[#C5A059]" />
            Select Categories to Compare ({activeCount} Active)
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={selectPrimary}
              className="text-stone-500 hover:text-[#1A1A1A] underline transition-colors"
            >
              Reset Default
            </button>
            <button
              onClick={selectAll}
              className="text-stone-500 hover:text-[#1A1A1A] underline transition-colors"
            >
              Show All
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {CATEGORIES.map((cat) => {
            const isVisible = visibleCategories[cat.id];
            return (
              <button
                key={cat.id}
                onClick={() => toggleCategory(cat.id)}
                className={`flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold border transition-all ${
                  isVisible
                    ? 'bg-[#FDFCF8] border-[#1A1A1A] text-[#1A1A1A] shadow-xs'
                    : 'bg-stone-100 border-stone-300 text-stone-400 opacity-60 hover:opacity-100'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: isVisible ? cat.color : '#A0A0A0' }}
                />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="bg-[#FDFCF8] border border-[#1A1A1A] p-4 sm:p-6 relative">
        {activeCount === 0 ? (
          <div className="h-72 flex flex-col items-center justify-center text-center p-6 text-stone-500 space-y-2">
            <RefreshCw className="w-6 h-6 text-[#C5A059] animate-spin" />
            <p className="font-serif italic text-sm">Please select at least one stamp category above to display the line graph.</p>
          </div>
        ) : (
          <div className="w-full h-80 sm:h-96">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 15, right: 25, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E0D8" vertical={false} />
                <XAxis
                  dataKey="year"
                  stroke="#1A1A1A"
                  tick={{ fontSize: 11, fontFamily: 'sans-serif', fill: '#1A1A1A' }}
                  tickLine={false}
                  axisLine={{ stroke: '#1A1A1A' }}
                />
                <YAxis
                  stroke="#1A1A1A"
                  tick={{ fontSize: 10, fontFamily: 'sans-serif', fill: '#555555' }}
                  tickLine={false}
                  axisLine={{ stroke: '#1A1A1A' }}
                  tickFormatter={(val) =>
                    metricMode === 'value' ? `$${val.toFixed(1)}` : `${val.toFixed(0)}%`
                  }
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-[#FDFCF8] border border-[#1A1A1A] p-3 shadow-lg font-sans text-xs space-y-2 min-w-[180px]">
                          <div className="font-serif font-bold text-[#1A1A1A] border-b border-[#1A1A1A] pb-1 text-sm flex items-center justify-between">
                            <span>Year {label}</span>
                            <span className="text-[10px] text-stone-400 uppercase tracking-widest font-normal">
                              {metricMode === 'value' ? 'Realization' : 'Growth Index'}
                            </span>
                          </div>
                          <div className="space-y-1.5">
                            {payload.map((entry, idx) => {
                              const catInfo = CATEGORIES.find((c) => c.id === entry.dataKey);
                              return (
                                <div key={idx} className="flex items-center justify-between gap-3 text-[11px]">
                                  <span className="flex items-center gap-1.5 font-medium text-stone-700">
                                    <span
                                      className="w-2 h-2 rounded-full inline-block"
                                      style={{ backgroundColor: entry.color }}
                                    />
                                    {catInfo?.name || entry.dataKey}
                                  </span>
                                  <span className="font-mono font-bold text-[#1A1A1A]">
                                    {metricMode === 'value'
                                      ? `$${Number(entry.value).toFixed(2)} USD`
                                      : `${Number(entry.value).toFixed(1)}%`}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend
                  wrapperStyle={{ paddingTop: '15px', fontSize: '11px', fontFamily: 'sans-serif' }}
                  formatter={(value) => {
                    const cat = CATEGORIES.find((c) => c.id === value);
                    return <span className="text-[#1A1A1A] font-semibold">{cat?.name || value}</span>;
                  }}
                />
                
                {CATEGORIES.map((cat) => {
                  if (!visibleCategories[cat.id]) return null;
                  return (
                    <Line
                      key={cat.id}
                      type="monotone"
                      dataKey={cat.id}
                      name={cat.id}
                      stroke={cat.color}
                      strokeWidth={2.5}
                      dot={{ r: 3.5, fill: cat.color, stroke: '#FDFCF8', strokeWidth: 1.5 }}
                      activeDot={{ r: 6, fill: cat.color, stroke: '#1A1A1A', strokeWidth: 2 }}
                    />
                  );
                })}
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Insight Footer */}
      <div className="p-4 bg-[#FDFCF8] border border-[#1A1A1A]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-stone-600">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0" />
          <span>
            <strong>Historical Insight:</strong> Astrophilately (Space) and Postal Transport history show the highest 14-year value expansion (+319% and +293% index growth).
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold shrink-0">
          Source: Philatelic Auction Records 2012–2026
        </span>
      </div>

    </div>
  );
};
