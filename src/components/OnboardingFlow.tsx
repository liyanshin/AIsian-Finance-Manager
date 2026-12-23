import React, { useState } from 'react';
import { Currency } from '../types';
import { MENTORS } from '../data/mentors';
import { MentorCard } from './MentorCard';
import { MentorInfoModal } from './MentorInfoModal';
import { ArrowLeft, ArrowRight, Check, Delete, Sparkles, Target, Wallet } from 'lucide-react';

interface OnboardingFlowProps {
  onCompleteOnboarding: (data: {
    currency: Currency;
    initialBalance: number;
    goalTitle: string;
    goalDesc: string;
    startDate: string;
    endDate: string;
    goalTarget: number;
    pmAmount: number;
    pmPeriod: 'weekly' | 'monthly';
    mentorId: number;
  }) => void;
  customMentorImages?: Record<number, string>;
  onUpdateCustomImage?: (mentorId: number, url: string) => void;
}

const CURRENCIES: { code: Currency; symbol: string; name: string }[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
  { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit' },
  { code: 'AED', symbol: 'AED', name: 'UAE Dirham' }
];

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  onCompleteOnboarding,
  customMentorImages,
  onUpdateCustomImage
}) => {
  const [step, setStep] = useState<number>(1);
  const [currency, setCurrency] = useState<Currency>('INR');
  const [balanceStr, setBalanceStr] = useState<string>('47820');

  const [goalTitle, setGoalTitle] = useState<string>('Emergency Laptop Fund');
  const [goalDesc, setGoalDesc] = useState<string>('Build a reliable savings buffer for tech upgrades');
  const [goalTarget, setGoalTarget] = useState<string>('15000');
  const [startDate, setStartDate] = useState<string>('2025-02-01');
  const [endDate, setEndDate] = useState<string>('2025-06-30');

  const [pmPeriod, setPmPeriod] = useState<'weekly' | 'monthly'>('monthly');
  const [pmAmountStr, setPmAmountStr] = useState<string>('5900');

  const [selectedMentorId, setSelectedMentorId] = useState<number>(3);
  const [infoMentorId, setInfoMentorId] = useState<number | null>(null);

  const symbol = CURRENCIES.find((c) => c.code === currency)?.symbol || '₹';

  const handleKeypad = (val: string, target: 'balance' | 'pm') => {
    const setter = target === 'balance' ? setBalanceStr : setPmAmountStr;
    setter((prev) => {
      if (val === 'del') return prev.length > 1 ? prev.slice(0, -1) : '0';
      if (val === '.' && prev.includes('.')) return prev;
      if (prev === '0' && val !== '.') return val;
      if (prev.length >= 9) return prev;
      return prev + val;
    });
  };

  const handleFinish = () => {
    onCompleteOnboarding({
      currency,
      initialBalance: parseFloat(balanceStr) || 12500,
      goalTitle: goalTitle.trim() || 'Smart Savings Goal',
      goalDesc: goalDesc.trim() || 'Stay disciplined every week',
      startDate,
      endDate,
      goalTarget: parseFloat(goalTarget) || 10000,
      pmAmount: parseFloat(pmAmountStr) || 5000,
      pmPeriod,
      mentorId: selectedMentorId
    });
  };

  return (
    <div className="min-h-full bg-black text-white p-5 pb-8 flex flex-col justify-between animate-fadeIn">
      <div>
        <div className="pt-6 flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={() => step > 1 && setStep(step - 1)}
            className={`w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition ${
              step === 1 ? 'opacity-0 pointer-events-none' : 'opacity-100 cursor-pointer'
            }`}
          >
            <ArrowLeft size={16} />
          </button>

          <span className="text-xs font-semibold text-purple-300 tracking-wide">
            Step {step} of 4
          </span>

          <div className="w-9" />
        </div>

        <div className="flex items-center justify-center gap-2 mb-6">
          {[1, 2, 3, 4].map((dot) => (
            <div
              key={dot}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                dot === step
                  ? 'w-8 bg-[#7B2EFF] shadow-[0_0_12px_rgba(123,46,255,0.7)]'
                  : dot < step
                  ? 'w-4 bg-purple-400/70'
                  : 'w-4 bg-white/15'
              }`}
            />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-5 animate-slideUp">
            <div>
              <h1 className="font-['Space_Grotesk'] text-2xl font-extrabold">Set Up Your Wallet</h1>
              <p className="text-xs text-neutral-400 mt-1">
                Choose your base currency and enter your current balance
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {CURRENCIES.map((c) => {
                const active = currency === c.code;
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => setCurrency(c.code)}
                    className={`p-2.5 rounded-2xl border text-center transition cursor-pointer ${
                      active
                        ? 'bg-[#7B2EFF]/25 border-[#7B2EFF] shadow-[0_0_16px_rgba(123,46,255,0.35)]'
                        : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.07]'
                    }`}
                  >
                    <div className="font-['Space_Grotesk'] font-bold text-sm">{c.symbol}</div>
                    <div className="text-[10px] text-neutral-400 mt-0.5">{c.code}</div>
                  </button>
                );
              })}
            </div>

            <div className="bg-gradient-to-br from-[#7B2EFF]/20 to-[#5A1FCC]/10 border border-purple-500/30 rounded-3xl p-4 text-center">
              <div className="text-[10px] uppercase tracking-widest text-purple-300 font-semibold">
                Current Balance
              </div>
              <div className="font-['Space_Grotesk'] text-4xl font-extrabold mt-1 truncate">
                {symbol} {Number(balanceStr || 0).toLocaleString()}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleKeypad(key, 'balance')}
                  className="h-12 rounded-2xl bg-white/[0.05] hover:bg-white/10 active:scale-95 border border-white/5 font-['Space_Grotesk'] font-bold text-lg flex items-center justify-center transition cursor-pointer"
                >
                  {key === 'del' ? <Delete size={18} className="text-purple-300" /> : key}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-slideUp">
            <div>
              <div className="inline-flex items-center gap-1.5 text-purple-400 text-xs font-semibold mb-1">
                <Target size={14} />
                <span>Main Quest</span>
              </div>
              <h1 className="font-['Space_Grotesk'] text-2xl font-extrabold">Financial Goal Setup</h1>
              <p className="text-xs text-neutral-400 mt-1">
                Give your mentor a clear savings target to defend
              </p>
            </div>

            <div className="space-y-3 bg-white/[0.03] border border-white/10 rounded-3xl p-4">
              <div>
                <label className="text-[11px] font-semibold text-neutral-400 block mb-1">
                  Goal Title
                </label>
                <input
                  type="text"
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 focus:border-[#7B2EFF] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                  placeholder="e.g., Save for new laptop"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-neutral-400 block mb-1">
                  Why it matters
                </label>
                <textarea
                  rows={2}
                  value={goalDesc}
                  onChange={(e) => setGoalDesc(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 focus:border-[#7B2EFF] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-neutral-400 block mb-1">
                  Target Amount ({symbol})
                </label>
                <input
                  type="number"
                  value={goalTarget}
                  onChange={(e) => setGoalTarget(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 focus:border-[#7B2EFF] rounded-xl px-3.5 py-2.5 text-sm font-['Space_Grotesk'] font-bold text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-neutral-400 block mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 focus:border-[#7B2EFF] rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-neutral-400 block mb-1">
                    Target Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 focus:border-[#7B2EFF] rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5 animate-slideUp">
            <div>
              <div className="inline-flex items-center gap-1.5 text-purple-400 text-xs font-semibold mb-1">
                <Wallet size={14} />
                <span>Discipline Pool</span>
              </div>
              <h1 className="font-['Space_Grotesk'] text-2xl font-extrabold">Pocket Money Limit</h1>
              <p className="text-xs text-neutral-400 mt-1">
                Set the spending pool your mentor will strictly track
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-white/[0.05] border border-white/10">
              {(['weekly', 'monthly'] as const).map((period) => (
                <button
                  key={period}
                  type="button"
                  onClick={() => setPmPeriod(period)}
                  className={`py-2.5 rounded-xl text-xs font-bold capitalize transition cursor-pointer ${
                    pmPeriod === period
                      ? 'bg-[#7B2EFF] text-white shadow-[0_0_16px_rgba(123,46,255,0.45)]'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>

            <div className="bg-gradient-to-br from-[#7B2EFF]/20 to-[#5A1FCC]/10 border border-purple-500/30 rounded-3xl p-4 text-center">
              <div className="text-[10px] uppercase tracking-widest text-purple-300 font-semibold">
                {pmPeriod} Spending Allowance
              </div>
              <div className="font-['Space_Grotesk'] text-4xl font-extrabold mt-1 truncate">
                {symbol} {Number(pmAmountStr || 0).toLocaleString()}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleKeypad(key, 'pm')}
                  className="h-12 rounded-2xl bg-white/[0.05] hover:bg-white/10 active:scale-95 border border-white/5 font-['Space_Grotesk'] font-bold text-lg flex items-center justify-center transition cursor-pointer"
                >
                  {key === 'del' ? <Delete size={18} className="text-purple-300" /> : key}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4 animate-slideUp">
            <div>
              <div className="inline-flex items-center gap-1.5 text-purple-400 text-xs font-semibold mb-1">
                <Sparkles size={14} />
                <span>Choose Your Boss</span>
              </div>
              <h1 className="font-['Space_Grotesk'] text-2xl font-extrabold">Pick Your Mentor</h1>
              <p className="text-xs text-neutral-400 mt-1">
                Select how strict your rewards, warnings & roasts should be
              </p>
            </div>

            <div className="space-y-4">
              {[1, 2, 3, 4].map((id) => (
                <MentorCard
                  key={id}
                  mentor={MENTORS[id]}
                  isSelected={selectedMentorId === id}
                  onSelect={(mId) => setSelectedMentorId(mId)}
                  onOpenInfo={(mId) => setInfoMentorId(mId)}
                  customImage={customMentorImages?.[id]}
                />
              ))}
            </div>

            <MentorInfoModal
              mentor={infoMentorId ? MENTORS[infoMentorId] : null}
              isOpen={infoMentorId !== null}
              onClose={() => setInfoMentorId(null)}
              onSelect={(mId) => setSelectedMentorId(mId)}
              customImage={infoMentorId ? customMentorImages?.[infoMentorId] : undefined}
              onUpdateCustomImage={onUpdateCustomImage}
            />
          </div>
        )}
      </div>

      <div className="pt-6">
        {step < 4 ? (
          <button
            type="button"
            onClick={() => setStep(step + 1)}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7B2EFF] to-[#5A1FCC] hover:brightness-110 active:scale-[0.99] text-white font-['Space_Grotesk'] font-bold text-sm shadow-[0_0_24px_rgba(123,46,255,0.45)] flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <span>Continue</span>
            <ArrowRight size={16} />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleFinish}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7B2EFF] to-[#5A1FCC] hover:brightness-110 active:scale-[0.99] text-white font-['Space_Grotesk'] font-bold text-sm shadow-[0_0_24px_rgba(123,46,255,0.5)] flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Check size={16} />
            <span>Confirm Mentor & Launch AIsian Finance Manager</span>
          </button>
        )}
      </div>
    </div>
  );
};
