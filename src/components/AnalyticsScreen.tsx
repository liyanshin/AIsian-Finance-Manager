import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, PieChart, Flame } from 'lucide-react';

interface AnalyticsScreenProps {
  currencySymbol: string;
  onNavigate: (screen: any) => void;
}

const PERIOD_MULTIPLIER: Record<'Day' | 'Week' | 'Month' | 'Year', number> = {
  Day: 0.08,
  Week: 0.25,
  Month: 1,
  Year: 11.2
};

const CATEGORIES = [
  { name: 'Food & Boba', base: 1450, pct: 36, color: '#7B2EFF' },
  { name: 'Wants & Fun', base: 1120, pct: 28, color: '#C026D3' },
  { name: 'Transport', base: 840, pct: 21, color: '#6366F1' },
  { name: 'Health & Other', base: 590, pct: 15, color: '#10B981' }
];

const HEATMAP_LEVELS = [
  0, 1, 2, 0, 1, 3, 2,
  1, 0, 1, 2, 1, 0, 2,
  3, 2, 1, 0, 2, 1, 3,
  1, 1, 0, 2, 3, 2, 1,
  0, 2, 1, 1, 0, 2, 1
];

export const AnalyticsScreen: React.FC<AnalyticsScreenProps> = ({
  currencySymbol,
  onNavigate
}) => {
  const [period, setPeriod] = useState<'Day' | 'Week' | 'Month' | 'Year'>('Month');
  const mult = PERIOD_MULTIPLIER[period];
  const totalSpend = Math.round(4000 * mult);

  const radius = 52;
  const circ = 2 * Math.PI * radius;
  let cumulativePct = 0;

  return (
    <div className="min-h-full bg-black text-white p-5 pb-28 space-y-5 animate-fadeIn">
      <div className="pt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition cursor-pointer"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="font-['Space_Grotesk'] text-xl font-extrabold">Spending Analytics</h1>
          <p className="text-xs text-neutral-400">Patterns, heatmaps & savings rate</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-white/[0.05] border border-white/10">
        {(['Day', 'Week', 'Month', 'Year'] as const).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPeriod(p)}
            className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              period === p
                ? 'bg-[#7B2EFF] text-white shadow-[0_0_16px_rgba(123,46,255,0.4)]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-5 space-y-4">
        <div className="flex items-center gap-2 font-['Space_Grotesk'] font-bold text-sm">
          <PieChart size={16} className="text-purple-400" />
          <span>Category Breakdown</span>
        </div>

        <div className="flex items-center gap-5">
          <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
            <svg className="w-32 h-32 -rotate-90" viewBox="0 0 128 128">
              <circle cx="64" cy="64" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="16" fill="none" />
              {CATEGORIES.map((cat) => {
                const dashLen = (cat.pct / 100) * circ;
                const dashOffset = -(cumulativePct / 100) * circ;
                cumulativePct += cat.pct;
                return (
                  <circle
                    key={cat.name}
                    cx="64"
                    cy="64"
                    r={radius}
                    stroke={cat.color}
                    strokeWidth="16"
                    fill="none"
                    strokeDasharray={`${dashLen} ${circ - dashLen}`}
                    strokeDashoffset={dashOffset}
                  />
                );
              })}
            </svg>
            <div className="absolute text-center">
              <div className="text-[9px] uppercase text-neutral-400 font-semibold">{period}</div>
              <div className="font-['Space_Grotesk'] text-sm font-extrabold">
                {currencySymbol}
                {totalSpend.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-2">
            {CATEGORIES.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="text-neutral-300 truncate">{cat.name}</span>
                </div>
                <span className="font-['Space_Grotesk'] font-bold shrink-0">{cat.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-['Space_Grotesk'] font-bold text-sm">
            <Flame size={16} className="text-purple-400" />
            <span>35-Day Spending Heatmap</span>
          </div>
          <span className="text-[10px] text-neutral-400">Low → High</span>
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {HEATMAP_LEVELS.map((lvl, idx) => {
            const colorClass =
              lvl === 0
                ? 'bg-white/[0.06]'
                : lvl === 1
                ? 'bg-[#7B2EFF]/30'
                : lvl === 2
                ? 'bg-[#7B2EFF]/65'
                : 'bg-[#C026D3] shadow-[0_0_8px_rgba(192,38,211,0.5)]';
            return <div key={idx} className={`aspect-square rounded-lg ${colorClass}`} />;
          })}
        </div>
      </div>

      <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-['Space_Grotesk'] font-bold text-sm">
            <TrendingUp size={16} className="text-emerald-400" />
            <span>Savings Rate Trend</span>
          </div>
          <span className="text-xs font-bold text-emerald-400">+28.4%</span>
        </div>

        <svg viewBox="0 0 280 95" className="w-full h-24 overflow-visible">
          <defs>
            <linearGradient id="savingsFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7B2EFF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7B2EFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 78 L 46 62 L 92 70 L 138 42 L 184 50 L 230 24 L 280 14 L 280 95 L 0 95 Z"
            fill="url(#savingsFill)"
          />
          <polyline
            fill="none"
            stroke="#9B5EFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="0,78 46,62 92,70 138,42 184,50 230,24 280,14"
          />
          {[
            [0, 78],
            [46, 62],
            [92, 70],
            [138, 42],
            [184, 50],
            [230, 24],
            [280, 14]
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.5" fill="#fff" stroke="#7B2EFF" strokeWidth="2" />
          ))}
        </svg>

        <div className="flex justify-between text-[10px] text-neutral-500">
          <span>W1</span>
          <span>W2</span>
          <span>W3</span>
          <span>W4</span>
          <span>W5</span>
          <span>W6</span>
          <span>Now</span>
        </div>
      </div>
    </div>
  );
};
