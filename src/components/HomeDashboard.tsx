import React, { useState } from 'react';
import { Currency, Mentor, Transaction, CategoryBudget, FinancialGoal } from '../types';
import {
  Bell,
  Plus,
  Sparkles,
  ChevronRight,
  Flame,
  TrendingDown,
  Calendar,
  ArrowUpRight,
  ArrowDownLeft
} from 'lucide-react';

interface HomeDashboardProps {
  balance: number;
  currency: Currency;
  currencySymbol: string;
  mentor: Mentor;
  kp: number;
  multiplier: number;
  transactions: Transaction[];
  budgets: CategoryBudget[];
  goal: FinancialGoal;
  pmLeft: number;
  pmTotal: number;
  onNavigate: (screen: any) => void;
  onTriggerReaction: (cat: string, name: string, amount: number) => void;
  customImage?: string;
}

const WEEKLY_DATA = [
  { label: 'M', val: 42 },
  { label: 'T', val: 65 },
  { label: 'W', val: 30 },
  { label: 'T', val: 85 },
  { label: 'F', val: 58 },
  { label: 'S', val: 92 },
  { label: 'S', val: 40 }
];

const MONTHLY_DATA = [
  { label: 'W1', val: 68 },
  { label: 'W2', val: 82 },
  { label: 'W3', val: 54 },
  { label: 'W4', val: 46 }
];

const UPCOMING_PAYMENTS = [
  { id: 'u1', title: 'Cloud Music Plan', date: 'In 3 days', amount: 149, icon: '🎵' },
  { id: 'u2', title: 'Gym Membership', date: 'In 7 days', amount: 1200, icon: '🏋️' }
];

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  balance,
  currency,
  currencySymbol,
  mentor,
  kp,
  multiplier,
  transactions,
  budgets,
  goal,
  pmLeft,
  pmTotal,
  onNavigate,
  onTriggerReaction,
  customImage
}) => {
  const [chartMode, setChartMode] = useState<'W' | 'M'>('W');
  const [imgFailed, setImgFailed] = useState(false);

  const avatarSrc = customImage || mentor.avatarImage;
  const goalPct = Math.min(100, Math.round((goal.savedAmount / Math.max(1, goal.targetAmount)) * 100));
  const pmPct = Math.min(100, Math.round((pmLeft / Math.max(1, pmTotal)) * 100));
  const chartData = chartMode === 'W' ? WEEKLY_DATA : MONTHLY_DATA;

  const circleRadius = 26;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference - (goalPct / 100) * circumference;

  return (
    <div className="min-h-full bg-black text-white p-5 pb-28 space-y-5 animate-fadeIn">
      <div className="pt-6 flex items-center justify-between">
        <div>
          <p className="text-[11px] text-purple-300 font-semibold tracking-wide uppercase">
            AIsian Finance Manager
          </p>
          <h1 className="font-['Space_Grotesk'] text-xl font-extrabold">Wallet Command</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('analytics')}
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition cursor-pointer"
            aria-label="Analytics"
          >
            <Bell size={18} className="text-purple-300" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="w-10 h-10 rounded-xl overflow-hidden border border-purple-400/50 bg-[#1a102b] relative flex items-center justify-center cursor-pointer"
            aria-label="Profile"
          >
            {!imgFailed && avatarSrc ? (
              <img
                src={avatarSrc}
                alt={mentor.name}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-lg">{mentor.avatarFallbackEmoji}</span>
            )}
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-br from-[#7B2EFF] via-[#6724DF] to-[#5A1FCC] rounded-3xl p-5 shadow-[0_14px_38px_rgba(123,46,255,0.4)] relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="flex items-center justify-between">
          <span className="text-xs text-purple-100/85 font-medium">Total Net Wallet</span>
          <button
            type="button"
            onClick={() => onNavigate('currency-select')}
            className="px-2.5 py-1 rounded-full bg-black/25 hover:bg-black/40 border border-white/20 text-[11px] font-bold flex items-center gap-1 transition cursor-pointer"
          >
            <span>{currency}</span>
            <ChevronRight size={12} />
          </button>
        </div>

        <div className="font-['Space_Grotesk'] text-[34px] font-extrabold tracking-tight mt-2">
          {currencySymbol} {balance.toLocaleString()}
        </div>

        <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-white/15">
          <div className="flex items-center gap-3 text-xs">
            <span className={`flex items-center gap-1 font-semibold ${kp < 0 ? 'text-rose-200' : 'text-amber-200'}`}>
              <Flame size={13} />
              {kp.toLocaleString()} PM
            </span>
            <span className="px-2 py-0.5 rounded-full bg-white/20 font-bold text-[11px]">
              {multiplier.toFixed(1)}x
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('records')}
            className="px-3.5 py-1.5 rounded-xl bg-white text-[#5A1FCC] hover:bg-purple-50 font-['Space_Grotesk'] font-bold text-xs flex items-center gap-1 shadow-md transition cursor-pointer"
          >
            <Plus size={14} />
            <span>Add</span>
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('budgets')}
        className="w-full text-left bg-white/[0.04] hover:bg-white/[0.06] border border-white/10 rounded-3xl p-4 flex items-center justify-between transition cursor-pointer"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r={circleRadius} stroke="rgba(255,255,255,0.1)" strokeWidth="6" fill="none" />
              <circle
                cx="32"
                cy="32"
                r={circleRadius}
                stroke="#7B2EFF"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
            <span className="absolute font-['Space_Grotesk'] text-xs font-extrabold">{goalPct}%</span>
          </div>

          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-wider text-purple-400 font-semibold">
              Active Goal Quest
            </div>
            <div className="font-['Space_Grotesk'] font-bold text-sm truncate">{goal.title}</div>
            <div className="text-xs text-neutral-400 mt-0.5">
              {currencySymbol}
              {goal.savedAmount.toLocaleString()} / {currencySymbol}
              {goal.targetAmount.toLocaleString()}
            </div>
          </div>
        </div>
        <ChevronRight size={18} className="text-neutral-500 shrink-0" />
      </button>

      <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-['Space_Grotesk'] font-bold text-sm">Pocket Money Pool</span>
          <span className="text-xs font-semibold text-purple-300">
            {currencySymbol}
            {pmLeft.toLocaleString()} left
          </span>
        </div>

        <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#7B2EFF] to-[#C026D3] transition-all duration-500"
            style={{ width: `${pmPct}%` }}
          />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          {budgets.slice(0, 4).map((b) => {
            const pct = Math.round((b.spent / Math.max(1, b.limit)) * 100);
            return (
              <div
                key={b.id}
                className="bg-black/50 border border-white/5 rounded-2xl px-3 py-2 flex items-center justify-between"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-sm">{b.icon}</span>
                  <span className="text-[11px] text-neutral-300 truncate">{b.cat}</span>
                </div>
                <span
                  className={`text-[10px] font-bold shrink-0 ${
                    pct >= 100 ? 'text-rose-400' : pct >= 75 ? 'text-amber-400' : 'text-emerald-400'
                  }`}
                >
                  {pct}%
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('ai-coach')}
        className="w-full text-left bg-gradient-to-r from-[#1A0D33] to-[#110822] border border-purple-500/35 rounded-3xl p-4 flex items-center gap-3.5 hover:border-purple-400/60 transition cursor-pointer"
      >
        <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-purple-400/40 bg-black shrink-0 flex items-center justify-center">
          {!imgFailed && avatarSrc ? (
            <img
              src={avatarSrc}
              alt={mentor.name}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-2xl">{mentor.avatarFallbackEmoji}</span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="font-['Space_Grotesk'] font-bold text-sm text-white">{mentor.name}</span>
            <Sparkles size={12} className="text-purple-400" />
            <span className="text-[10px] text-purple-300 font-medium">{mentor.diff}</span>
          </div>
          <p className="text-xs text-neutral-300 italic mt-0.5 line-clamp-2">&ldquo;{mentor.quote}&rdquo;</p>
        </div>

        <ChevronRight size={16} className="text-purple-400 shrink-0" />
      </button>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-['Space_Grotesk'] font-bold text-base">Recent Transactions</h2>
          <button
            type="button"
            onClick={() => onNavigate('records')}
            className="text-xs text-purple-400 hover:text-purple-300 font-semibold cursor-pointer"
          >
            See all
          </button>
        </div>

        <div className="space-y-2.5">
          {transactions.slice(0, 4).map((t) => {
            const isIncome = t.type === 'income';
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => !isIncome && onTriggerReaction(t.cat, t.name, t.amount)}
                className="w-full text-left bg-white/[0.04] hover:bg-white/[0.07] border border-white/5 rounded-2xl p-3 flex items-center justify-between transition cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isIncome ? 'bg-emerald-500/15 text-emerald-400' : 'bg-purple-500/15 text-purple-300'
                    }`}
                  >
                    {isIncome ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">{t.name}</div>
                    <div className="text-[11px] text-neutral-400">
                      {t.cat} • {t.date}
                    </div>
                  </div>
                </div>

                <div
                  className={`font-['Space_Grotesk'] font-bold text-sm shrink-0 ${
                    isIncome ? 'text-emerald-400' : 'text-white'
                  }`}
                >
                  {isIncome ? '+' : '-'}
                  {currencySymbol}
                  {t.amount.toLocaleString()}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-['Space_Grotesk'] font-bold text-sm flex items-center gap-1.5">
              <TrendingDown size={15} className="text-purple-400" />
              Spending Breakdown
            </h3>
            <p className="text-[11px] text-neutral-400">Tap to open detailed analytics</p>
          </div>
          <div className="flex bg-black/60 border border-white/10 rounded-xl p-0.5">
            {(['W', 'M'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setChartMode(m)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition cursor-pointer ${
                  chartMode === m ? 'bg-[#7B2EFF] text-white' : 'text-neutral-400'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('analytics')}
          className="w-full flex items-end justify-between gap-2 h-28 pt-2 cursor-pointer"
        >
          {chartData.map((bar, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full rounded-t-xl bg-white/10 overflow-hidden h-full flex items-end">
                <div
                  className="w-full rounded-t-xl bg-gradient-to-t from-[#5A1FCC] to-[#9B5EFF] transition-all duration-500"
                  style={{ height: `${bar.val}%` }}
                />
              </div>
              <span className="text-[10px] text-neutral-400 font-medium">{bar.label}</span>
            </div>
          ))}
        </button>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-sm font-['Space_Grotesk'] font-bold">
          <Calendar size={15} className="text-purple-400" />
          <span>Upcoming Planned Payments</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {UPCOMING_PAYMENTS.map((p) => (
            <div key={p.id} className="bg-white/[0.04] border border-white/10 rounded-2xl p-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-lg">{p.icon}</span>
                <span className="text-[10px] text-purple-300 font-semibold">{p.date}</span>
              </div>
              <div className="text-xs font-semibold text-white truncate">{p.title}</div>
              <div className="font-['Space_Grotesk'] text-sm font-extrabold text-purple-300">
                {currencySymbol}
                {p.amount.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
