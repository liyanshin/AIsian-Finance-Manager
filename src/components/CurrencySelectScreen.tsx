import React, { useState } from 'react';
import { Currency } from '../types';
import { ArrowLeft, Search, CheckCircle2, Globe } from 'lucide-react';

interface CurrencySelectScreenProps {
  currentCurrency: Currency;
  onSelectCurrency: (c: Currency) => void;
  onNavigateBack: () => void;
}

const CURRENCY_LIST: { code: Currency; symbol: string; name: string; region: string; flag: string }[] = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', region: 'India', flag: '🇮🇳' },
  { code: 'USD', symbol: '$', name: 'US Dollar', region: 'United States', flag: '🇺🇸' },
  { code: 'EUR', symbol: '€', name: 'Euro', region: 'European Union', flag: '🇪🇺' },
  { code: 'GBP', symbol: '£', name: 'British Pound', region: 'United Kingdom', flag: '🇬🇧' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', region: 'Japan', flag: '🇯🇵' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', region: 'Singapore', flag: '🇸🇬' },
  { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit', region: 'Malaysia', flag: '🇲🇾' },
  { code: 'THB', symbol: '฿', name: 'Thai Baht', region: 'Thailand', flag: '🇹🇭' },
  { code: 'PHP', symbol: '₱', name: 'Philippine Peso', region: 'Philippines', flag: '🇵🇭' },
  { code: 'IDR', symbol: 'Rp', name: 'Indonesian Rupiah', region: 'Indonesia', flag: '🇮🇩' },
  { code: 'AED', symbol: 'AED', name: 'UAE Dirham', region: 'United Arab Emirates', flag: '🇦🇪' }
];

export const CurrencySelectScreen: React.FC<CurrencySelectScreenProps> = ({
  currentCurrency,
  onSelectCurrency,
  onNavigateBack
}) => {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Currency>(currentCurrency);

  const activeItem = CURRENCY_LIST.find((c) => c.code === selected) || CURRENCY_LIST[0];

  const filtered = CURRENCY_LIST.filter(
    (c) =>
      c.code.toLowerCase().includes(query.toLowerCase()) ||
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.region.toLowerCase().includes(query.toLowerCase())
  );

  const handleApply = () => {
    onSelectCurrency(selected);
    onNavigateBack();
  };

  return (
    <div className="min-h-full bg-black text-white p-5 pb-28 space-y-5 animate-fadeIn relative">
      <div className="pt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={onNavigateBack}
          className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition cursor-pointer"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="font-['Space_Grotesk'] text-xl font-extrabold flex items-center gap-2">
            <span>Wallet Currency</span>
            <Globe size={18} className="text-purple-400" />
          </h1>
          <p className="text-xs text-neutral-400">Display format across all charts & goals</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-[#7B2EFF] to-[#5A1FCC] rounded-3xl p-4 shadow-[0_10px_30px_rgba(123,46,255,0.35)] flex items-center justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-purple-200 font-semibold">
            Active Currency
          </div>
          <div className="font-['Space_Grotesk'] text-xl font-extrabold mt-0.5 flex items-center gap-2">
            <span>{activeItem.flag}</span>
            <span>{activeItem.code}</span>
          </div>
          <div className="text-xs text-purple-100/80">{activeItem.name}</div>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-black/25 flex items-center justify-center font-['Space_Grotesk'] text-2xl font-extrabold">
          {activeItem.symbol}
        </div>
      </div>

      <div className="flex items-center gap-2.5 bg-white/[0.04] border border-white/10 focus-within:border-[#7B2EFF] rounded-2xl px-3.5 py-3 transition">
        <Search size={16} className="text-neutral-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search currency or country..."
          className="w-full bg-transparent text-sm text-white placeholder-neutral-500 focus:outline-none"
        />
      </div>

      <div className="space-y-2.5">
        {filtered.map((item) => {
          const isSelected = selected === item.code;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => setSelected(item.code)}
              className={`w-full p-3.5 rounded-2xl border flex items-center justify-between transition cursor-pointer ${
                isSelected
                  ? 'bg-[#7B2EFF]/20 border-[#7B2EFF] shadow-[0_0_20px_rgba(123,46,255,0.25)]'
                  : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
              }`}
            >
              <div className="flex items-center gap-3 text-left">
                <span className="text-2xl">{item.flag}</span>
                <div>
                  <div className="font-['Space_Grotesk'] font-bold text-sm text-white">
                    {item.code} <span className="text-purple-300 ml-1">{item.symbol}</span>
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    {item.name} • {item.region}
                  </div>
                </div>
              </div>
              {isSelected ? (
                <CheckCircle2 size={20} className="text-purple-400 shrink-0" />
              ) : (
                <div className="w-5 h-5 rounded-full border border-white/20 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      <div className="sticky bottom-0 pt-3 bg-gradient-to-t from-black via-black to-transparent">
        <button
          type="button"
          onClick={handleApply}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7B2EFF] to-[#5A1FCC] hover:brightness-110 active:scale-[0.99] text-white font-['Space_Grotesk'] font-bold text-sm shadow-[0_0_24px_rgba(123,46,255,0.45)] cursor-pointer transition"
        >
          Apply {activeItem.code} ({activeItem.symbol})
        </button>
      </div>
    </div>
  );
};
