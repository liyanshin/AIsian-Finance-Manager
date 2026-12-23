import React, { useState } from 'react';
import { Category, Transaction, TransactionType } from '../types';
import {
  ArrowLeft,
  Delete,
  Search,
  Check,
  ArrowDownLeft,
  ArrowUpRight,
  ArrowLeftRight
} from 'lucide-react';

interface RecordsManagerProps {
  currencySymbol: string;
  transactions: Transaction[];
  onAddTransaction: (txn: Omit<Transaction, 'id'>) => void;
  onNavigate: (screen: any) => void;
}

const CATEGORIES: Category[] = ['Food', 'Wants', 'Transport', 'Health', 'Other', 'Income'];

export const RecordsManager: React.FC<RecordsManagerProps> = ({
  currencySymbol,
  transactions,
  onAddTransaction,
  onNavigate
}) => {
  const [type, setType] = useState<TransactionType>('expense');
  const [amountStr, setAmountStr] = useState<string>('0');
  const [category, setCategory] = useState<Category>('Food');
  const [note, setNote] = useState<string>('');
  const [account, setAccount] = useState<string>('Main Wallet');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleKeypad = (val: string) => {
    setAmountStr((prev) => {
      if (val === 'del') return prev.length > 1 ? prev.slice(0, -1) : '0';
      if (val === '.' && prev.includes('.')) return prev;
      if (prev === '0' && val !== '.') return val;
      if (prev.length >= 8) return prev;
      return prev + val;
    });
  };

  const handleSubmit = () => {
    const parsed = parseFloat(amountStr);
    if (!parsed || parsed <= 0) return;

    onAddTransaction({
      type,
      cat: type === 'income' ? 'Income' : category,
      name: note.trim() || `${type === 'income' ? 'Income' : category} Entry`,
      amount: parsed,
      account,
      date,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    setAmountStr('0');
    setNote('');
  };

  const filteredTxns = transactions.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.cat.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.account.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          <h1 className="font-['Space_Grotesk'] text-xl font-extrabold">Records Manager</h1>
          <p className="text-xs text-neutral-400">Log transactions & trigger mentor feedback</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-white/[0.05] border border-white/10">
        {(['expense', 'income', 'transfer'] as TransactionType[]).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => {
              setType(tab);
              if (tab === 'income') setCategory('Income');
              else if (category === 'Income') setCategory('Food');
            }}
            className={`py-2.5 rounded-xl text-xs font-bold capitalize transition cursor-pointer ${
              type === tab
                ? 'bg-[#7B2EFF] text-white shadow-[0_0_16px_rgba(123,46,255,0.45)]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-gradient-to-br from-[#7B2EFF]/20 to-[#5A1FCC]/10 border border-purple-500/35 rounded-3xl p-4 text-center">
        <div className="text-[10px] uppercase tracking-widest text-purple-300 font-semibold">
          {type} Amount
        </div>
        <div className="font-['Space_Grotesk'] text-4xl font-extrabold mt-1 truncate">
          {currencySymbol} {Number(amountStr || 0).toLocaleString()}
        </div>
      </div>

      {type !== 'income' && (
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.filter((c) => c !== 'Income').map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                category === cat
                  ? 'bg-[#7B2EFF] border-purple-400 text-white'
                  : 'bg-white/[0.04] border-white/10 text-neutral-300 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 block mb-1">
            Account
          </label>
          <select
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            className="w-full bg-white/[0.04] border border-white/10 focus:border-[#7B2EFF] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
          >
            <option value="Main Wallet" className="bg-neutral-900">Main Wallet</option>
            <option value="Cash" className="bg-neutral-900">Cash</option>
            <option value="Debit Card" className="bg-neutral-900">Debit Card</option>
            <option value="Savings" className="bg-neutral-900">Savings</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 block mb-1">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-white/[0.04] border border-white/10 focus:border-[#7B2EFF] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Add a note (e.g., Boba Tea, Metro Pass)..."
        className="w-full bg-white/[0.04] border border-white/10 focus:border-[#7B2EFF] rounded-2xl px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none"
      />

      <div className="grid grid-cols-3 gap-2">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => handleKeypad(key)}
            className="h-11 rounded-2xl bg-white/[0.05] hover:bg-white/10 active:scale-95 border border-white/5 font-['Space_Grotesk'] font-bold text-base flex items-center justify-center transition cursor-pointer"
          >
            {key === 'del' ? <Delete size={17} className="text-purple-300" /> : key}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7B2EFF] to-[#5A1FCC] hover:brightness-110 active:scale-[0.99] text-white font-['Space_Grotesk'] font-bold text-sm shadow-[0_0_24px_rgba(123,46,255,0.45)] flex items-center justify-center gap-2 transition cursor-pointer"
      >
        <Check size={16} />
        <span>Log {type}</span>
      </button>

      <div className="pt-2 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-['Space_Grotesk'] font-bold text-base">Transaction History</h2>
          <span className="text-xs text-neutral-400">{filteredTxns.length} records</span>
        </div>

        <div className="flex items-center gap-2 bg-white/[0.04] border border-white/10 focus-within:border-[#7B2EFF] rounded-2xl px-3.5 py-2.5 transition">
          <Search size={15} className="text-neutral-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search records..."
            className="w-full bg-transparent text-xs text-white placeholder-neutral-500 focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          {filteredTxns.map((t) => (
            <div
              key={t.id}
              className="bg-white/[0.04] border border-white/5 rounded-2xl p-3 flex items-center justify-between"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    t.type === 'income'
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : t.type === 'transfer'
                      ? 'bg-blue-500/15 text-blue-400'
                      : 'bg-purple-500/15 text-purple-300'
                  }`}
                >
                  {t.type === 'income' ? (
                    <ArrowDownLeft size={16} />
                  ) : t.type === 'transfer' ? (
                    <ArrowLeftRight size={16} />
                  ) : (
                    <ArrowUpRight size={16} />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white truncate">{t.name}</div>
                  <div className="text-[10px] text-neutral-400 truncate">
                    {t.cat} • {t.account} • {t.date}
                  </div>
                </div>
              </div>
              <div
                className={`font-['Space_Grotesk'] font-bold text-sm shrink-0 ${
                  t.type === 'income' ? 'text-emerald-400' : 'text-white'
                }`}
              >
                {t.type === 'income' ? '+' : '-'}
                {currencySymbol}
                {t.amount.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
