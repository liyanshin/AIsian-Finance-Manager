import React from 'react';
import { ScreenId } from '../types';
import { Home, Target, Trophy, Bot, Medal } from 'lucide-react';

interface BottomNavProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

const NAV_ITEMS: { id: ScreenId; label: string; icon: React.FC<{ size?: number; className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'budgets', label: 'Budgets', icon: Target },
  { id: 'rewards', label: 'Rewards', icon: Trophy },
  { id: 'ai-coach', label: 'Coach', icon: Bot },
  { id: 'leaderboard', label: 'Ranks', icon: Medal }
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  const hiddenScreens: ScreenId[] = ['splash', 'auth', 'ob1', 'ob2', 'ob3', 'currency-select'];
  if (hiddenScreens.includes(activeScreen)) return null;

  return (
    <div className="absolute bottom-3 left-3 right-3 z-40 max-w-md mx-auto">
      <div className="bg-[#0D0A14]/90 backdrop-blur-xl border border-purple-500/30 rounded-3xl px-2 py-2 flex items-center justify-around shadow-[0_12px_36px_rgba(0,0,0,0.85)]">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-2xl transition cursor-pointer ${
                isActive
                  ? 'bg-[#7B2EFF]/25 text-purple-300 shadow-[0_0_16px_rgba(123,46,255,0.3)]'
                  : 'text-neutral-500 hover:text-neutral-300'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-purple-300' : ''} />
              <span className="text-[10px] font-semibold mt-0.5">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
