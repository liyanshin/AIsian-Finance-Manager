import React, { useState } from 'react';
import { Mentor, ShopItem, Achievement } from '../types';
import { ArrowLeft, Flame, ShoppingBag, Award, Check, Sparkles } from 'lucide-react';

interface RewardsScreenProps {
  kp: number;
  multiplier: number;
  mentor: Mentor;
  shopItems: ShopItem[];
  achievements: Achievement[];
  onPurchaseItem: (itemId: string, cost: number) => void;
  onNavigate: (screen: any) => void;
  customImage?: string;
}

export const RewardsScreen: React.FC<RewardsScreenProps> = ({
  kp,
  multiplier,
  mentor,
  shopItems,
  achievements,
  onPurchaseItem,
  onNavigate,
  customImage
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const avatarSrc = customImage || mentor.avatarImage;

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
          <h1 className="font-['Space_Grotesk'] text-xl font-extrabold">Rewards Hub</h1>
          <p className="text-xs text-neutral-400">Spend Pocketmoney coins & unlock perks</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-[#7B2EFF] via-[#6724DF] to-[#5A1FCC] rounded-3xl p-5 shadow-[0_14px_38px_rgba(123,46,255,0.4)] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-purple-200 font-semibold">
              Pocketmoney coins Balance
            </div>
            <div className={`font-['Space_Grotesk'] text-4xl font-extrabold mt-1 ${kp < 0 ? 'text-rose-200' : ''}`}>
              {kp.toLocaleString()} <span className={`text-lg ${kp < 0 ? 'text-rose-300' : 'text-amber-200'}`}>PM</span>
            </div>
          </div>

          <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-white/30 bg-black/40 flex items-center justify-center shrink-0">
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
        </div>

        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/15 text-center">
          <div>
            <div className="text-[10px] text-purple-200">Multiplier</div>
            <div className="font-['Space_Grotesk'] font-extrabold text-sm">{multiplier.toFixed(1)}x</div>
          </div>
          <div>
            <div className="text-[10px] text-purple-200">Global Rank</div>
            <div className="font-['Space_Grotesk'] font-extrabold text-sm">#4</div>
          </div>
          <div>
            <div className="text-[10px] text-purple-200">Mentor</div>
            <div className="font-['Space_Grotesk'] font-extrabold text-sm truncate">{mentor.name}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold">
            <Flame size={14} />
            <span>No-Impulse Streak</span>
          </div>
          <div className="font-['Space_Grotesk'] text-xl font-extrabold">Daily Streak</div>
          <div className="text-[10px] text-neutral-400">+{mentor.dailyStreakPM} PM per day</div>
        </div>

        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 text-purple-400 text-xs font-bold">
            <Sparkles size={14} />
            <span>Weekly Bonus</span>
          </div>
          <div className="font-['Space_Grotesk'] text-xl font-extrabold">7-Day Goal</div>
          <div className="text-[10px] text-neutral-400">+{mentor.weeklyStreakPM} PM per week</div>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="font-['Space_Grotesk'] font-bold text-base flex items-center gap-1.5">
          <ShoppingBag size={16} className="text-purple-400" />
          <span>Reward Shop</span>
        </h2>

        <div className="grid grid-cols-2 gap-2.5">
          {shopItems.map((item) => (
            <div
              key={item.id}
              className="bg-white/[0.04] border border-white/10 rounded-2xl p-3.5 flex flex-col justify-between space-y-3"
            >
              <div>
                <div
                  className={`w-full h-14 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-2xl mb-2.5`}
                >
                  {item.icon}
                </div>
                <div className="font-['Space_Grotesk'] font-bold text-xs text-white">{item.name}</div>
                <div className="text-[10px] text-neutral-400 capitalize mt-0.5">{item.type}</div>
              </div>

              {item.unlocked ? (
                <div className="w-full py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold flex items-center justify-center gap-1">
                  <Check size={12} />
                  <span>Unlocked</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onPurchaseItem(item.id, item.cost)}
                  className="w-full py-2 rounded-xl bg-[#7B2EFF] hover:bg-[#8B46FF] text-white text-[11px] font-bold transition cursor-pointer"
                >
                  {item.cost.toLocaleString()} PM
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="font-['Space_Grotesk'] font-bold text-base flex items-center gap-1.5">
          <Award size={16} className="text-purple-400" />
          <span>Achievements</span>
        </h2>

        <div className="space-y-2">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`rounded-2xl p-3.5 border flex items-center gap-3 ${
                ach.earned ? 'bg-[#7B2EFF]/10 border-purple-500/35' : 'bg-white/[0.03] border-white/10 opacity-65'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-black/50 flex items-center justify-center text-xl shrink-0">
                {ach.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-['Space_Grotesk'] font-bold text-xs text-white truncate">{ach.name}</div>
                <div className="text-[11px] text-neutral-400 truncate">{ach.desc}</div>
              </div>
              {ach.earned ? (
                <span className="text-[10px] font-bold text-emerald-400 shrink-0">Earned</span>
              ) : (
                <span className="text-[10px] font-semibold text-neutral-500 shrink-0">Locked</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
