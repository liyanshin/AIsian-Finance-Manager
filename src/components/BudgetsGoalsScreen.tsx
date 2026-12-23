import React, { useState } from 'react';
import { CategoryBudget, FinancialGoal } from '../types';
import { ArrowLeft, Plus, Target, Wallet, X } from 'lucide-react';

interface BudgetsGoalsScreenProps {
  currencySymbol: string;
  budgets: CategoryBudget[];
  goals: FinancialGoal[];
  onAddBudget: (b: Omit<CategoryBudget, 'id'>) => void;
  onAddGoal: (g: Omit<FinancialGoal, 'id' | 'savedAmount'>) => void;
  onNavigate: (screen: any) => void;
}

export const BudgetsGoalsScreen: React.FC<BudgetsGoalsScreenProps> = ({
  currencySymbol,
  budgets,
  goals,
  onAddBudget,
  onAddGoal,
  onNavigate
}) => {
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [showGoalModal, setShowGoalModal] = useState(false);

  const [newBudgetCat, setNewBudgetCat] = useState('');
  const [newBudgetLimit, setNewBudgetLimit] = useState('1500');
  const [newBudgetIcon, setNewBudgetIcon] = useState('🛍️');

  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalDesc, setNewGoalDesc] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState('10000');
  const [newGoalEnd, setNewGoalEnd] = useState('2025-12-31');

  const totalLimit = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const poolPct = Math.min(100, Math.round((totalSpent / Math.max(1, totalLimit)) * 100));

  const handleSaveBudget = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBudgetCat.trim()) return;
    onAddBudget({
      cat: newBudgetCat.trim(),
      limit: parseFloat(newBudgetLimit) || 1000,
      spent: 0,
      icon: newBudgetIcon || '💸'
    });
    setNewBudgetCat('');
    setNewBudgetLimit('1500');
    setShowBudgetModal(false);
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    onAddGoal({
      title: newGoalTitle.trim(),
      description: newGoalDesc.trim() || 'Stay disciplined to unlock this goal',
      targetAmount: parseFloat(newGoalTarget) || 10000,
      startDate: new Date().toISOString().split('T')[0],
      endDate: newGoalEnd
    });
    setNewGoalTitle('');
    setNewGoalDesc('');
    setNewGoalTarget('10000');
    setShowGoalModal(false);
  };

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
          <h1 className="font-['Space_Grotesk'] text-xl font-extrabold">Budgets & Goals</h1>
          <p className="text-xs text-neutral-400">Category limits and savings quests</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-[#7B2EFF] to-[#5A1FCC] rounded-3xl p-5 shadow-[0_12px_32px_rgba(123,46,255,0.35)] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-purple-100">
            <Wallet size={14} />
            <span>Total Monthly Budget Pool</span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-black/25 text-xs font-bold">
            {poolPct}% used
          </span>
        </div>

        <div className="flex items-baseline justify-between">
          <div className="font-['Space_Grotesk'] text-3xl font-extrabold">
            {currencySymbol}
            {totalSpent.toLocaleString()}
          </div>
          <div className="text-xs text-purple-100/80">
            of {currencySymbol}
            {totalLimit.toLocaleString()}
          </div>
        </div>

        <div className="w-full h-2.5 rounded-full bg-black/25 overflow-hidden">
          <div
            className="h-full rounded-full bg-white transition-all duration-500"
            style={{ width: `${poolPct}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-['Space_Grotesk'] font-bold text-base">Category Allocations</h2>
          <button
            type="button"
            onClick={() => setShowBudgetModal(true)}
            className="px-3 py-1.5 rounded-xl bg-[#7B2EFF]/20 border border-purple-500/40 text-purple-300 text-xs font-bold flex items-center gap-1 hover:bg-[#7B2EFF]/30 transition cursor-pointer"
          >
            <Plus size={13} />
            <span>Add</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {budgets.map((b) => {
            const pct = Math.min(100, Math.round((b.spent / Math.max(1, b.limit)) * 100));
            const rawPct = Math.round((b.spent / Math.max(1, b.limit)) * 100);
            const barColor =
              rawPct >= 100
                ? 'bg-rose-500'
                : rawPct >= 75
                ? 'bg-amber-400'
                : 'bg-gradient-to-r from-[#7B2EFF] to-[#C026D3]';

            return (
              <div key={b.id} className="bg-white/[0.04] border border-white/10 rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{b.icon}</span>
                    <div>
                      <div className="font-['Space_Grotesk'] font-bold text-sm">{b.cat}</div>
                      <div className="text-[11px] text-neutral-400">
                        {currencySymbol}
                        {Math.max(0, b.limit - b.spent).toLocaleString()} left
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-['Space_Grotesk'] font-bold text-sm">
                      {currencySymbol}
                      {b.spent.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-neutral-500">
                      / {currencySymbol}
                      {b.limit.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-500 ${barColor}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between">
          <h2 className="font-['Space_Grotesk'] font-bold text-base flex items-center gap-1.5">
            <Target size={16} className="text-purple-400" />
            <span>Savings Goals Quests</span>
          </h2>
          <button
            type="button"
            onClick={() => setShowGoalModal(true)}
            className="px-3 py-1.5 rounded-xl bg-[#7B2EFF]/20 border border-purple-500/40 text-purple-300 text-xs font-bold flex items-center gap-1 hover:bg-[#7B2EFF]/30 transition cursor-pointer"
          >
            <Plus size={13} />
            <span>New Goal</span>
          </button>
        </div>

        <div className="space-y-3">
          {goals.map((g) => {
            const pct = Math.min(100, Math.round((g.savedAmount / Math.max(1, g.targetAmount)) * 100));
            return (
              <div
                key={g.id}
                className="bg-gradient-to-br from-[#170C2E] to-[#0E091A] border border-purple-500/30 rounded-3xl p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-['Space_Grotesk'] font-bold text-sm text-white">{g.title}</h3>
                    <p className="text-[11px] text-neutral-400 mt-0.5">{g.description}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#7B2EFF]/25 text-purple-200 font-['Space_Grotesk'] font-bold text-xs shrink-0">
                    {pct}%
                  </span>
                </div>

                <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#7B2EFF] to-emerald-400 transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-neutral-400">
                  <span>
                    Saved {currencySymbol}
                    {g.savedAmount.toLocaleString()} / {currencySymbol}
                    {g.targetAmount.toLocaleString()}
                  </span>
                  <span>Due {g.endDate}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showBudgetModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-5">
          <form
            onSubmit={handleSaveBudget}
            className="w-full max-w-[350px] bg-[#120D1D] border border-purple-500/35 rounded-3xl p-5 space-y-4 animate-scaleIn"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-['Space_Grotesk'] font-bold text-lg">Add Budget Category</h3>
              <button
                type="button"
                onClick={() => setShowBudgetModal(false)}
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <input
              type="text"
              required
              value={newBudgetCat}
              onChange={(e) => setNewBudgetCat(e.target.value)}
              placeholder="Category name (e.g., Gaming)"
              className="w-full bg-black/60 border border-white/10 focus:border-[#7B2EFF] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={newBudgetIcon}
                onChange={(e) => setNewBudgetIcon(e.target.value)}
                placeholder="Emoji"
                className="w-full bg-black/60 border border-white/10 focus:border-[#7B2EFF] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
              />
              <input
                type="number"
                required
                value={newBudgetLimit}
                onChange={(e) => setNewBudgetLimit(e.target.value)}
                placeholder={`Limit (${currencySymbol})`}
                className="w-full bg-black/60 border border-white/10 focus:border-[#7B2EFF] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#7B2EFF] to-[#5A1FCC] font-['Space_Grotesk'] font-bold text-sm cursor-pointer"
            >
              Save Budget
            </button>
          </form>
        </div>
      )}

      {showGoalModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-5">
          <form
            onSubmit={handleSaveGoal}
            className="w-full max-w-[350px] bg-[#120D1D] border border-purple-500/35 rounded-3xl p-5 space-y-3.5 animate-scaleIn"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-['Space_Grotesk'] font-bold text-lg">Create Savings Goal</h3>
              <button
                type="button"
                onClick={() => setShowGoalModal(false)}
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <input
              type="text"
              required
              value={newGoalTitle}
              onChange={(e) => setNewGoalTitle(e.target.value)}
              placeholder="Goal title"
              className="w-full bg-black/60 border border-white/10 focus:border-[#7B2EFF] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
            />
            <textarea
              rows={2}
              value={newGoalDesc}
              onChange={(e) => setNewGoalDesc(e.target.value)}
              placeholder="Short description..."
              className="w-full bg-black/60 border border-white/10 focus:border-[#7B2EFF] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none resize-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                required
                value={newGoalTarget}
                onChange={(e) => setNewGoalTarget(e.target.value)}
                placeholder={`Target (${currencySymbol})`}
                className="w-full bg-black/60 border border-white/10 focus:border-[#7B2EFF] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
              />
              <input
                type="date"
                value={newGoalEnd}
                onChange={(e) => setNewGoalEnd(e.target.value)}
                className="w-full bg-black/60 border border-white/10 focus:border-[#7B2EFF] rounded-xl px-2.5 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#7B2EFF] to-[#5A1FCC] font-['Space_Grotesk'] font-bold text-sm cursor-pointer"
            >
              Launch Goal Quest
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
