import React from 'react';
import { LeaderboardUser } from '../types';
import { ArrowLeft, Trophy, Flame, TrendingUp } from 'lucide-react';

interface LeaderboardScreenProps {
  users: LeaderboardUser[];
  onNavigate: (screen: any) => void;
}

export const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ users, onNavigate }) => {
  const currentUser = users.find((u) => u.isCurrentUser) || users[0];

  const getRankBadge = (rank: number) => {
    if (rank === 1) return 'bg-amber-400/20 text-amber-300 border-amber-400/40';
    if (rank === 2) return 'bg-slate-300/20 text-slate-200 border-slate-300/40';
    if (rank === 3) return 'bg-orange-400/20 text-orange-300 border-orange-400/40';
    return 'bg-white/5 text-neutral-300 border-white/10';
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
          <h1 className="font-['Space_Grotesk'] text-xl font-extrabold flex items-center gap-2">
            <span>Leaderboard</span>
            <Trophy size={18} className="text-amber-400" />
          </h1>
          <p className="text-xs text-neutral-400">Top disciplined savers this season</p>
        </div>
      </div>

      {currentUser && (
        <div className="bg-gradient-to-br from-[#7B2EFF] to-[#5A1FCC] rounded-3xl p-4 shadow-[0_12px_32px_rgba(123,46,255,0.38)] flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-black/30 flex items-center justify-center text-2xl shrink-0">
              {currentUser.avatar}
            </div>
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-wider text-purple-200 font-semibold">
                Your Standing
              </div>
              <div className="font-['Space_Grotesk'] font-extrabold text-sm truncate">
                {currentUser.name}
              </div>
              <div className="text-[11px] text-purple-100/85">
                {currentUser.savedPct}% saved • {currentUser.streak}d streak
              </div>
            </div>
          </div>

          <div className="text-right shrink-0">
            <div className="font-['Space_Grotesk'] text-2xl font-extrabold">#{currentUser.rank}</div>
            <div className="text-[10px] font-bold text-amber-200">
              {currentUser.score.toLocaleString()} PM
            </div>
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        <h2 className="font-['Space_Grotesk'] font-bold text-sm text-neutral-300">
          Top Savings Bosses
        </h2>

        {users.map((user) => (
          <div
            key={user.rank}
            className={`rounded-2xl p-3.5 border flex items-center justify-between transition ${
              user.isCurrentUser
                ? 'bg-[#7B2EFF]/15 border-purple-500/50 shadow-[0_0_20px_rgba(123,46,255,0.2)]'
                : 'bg-white/[0.04] border-white/10'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-8 h-8 rounded-xl border flex items-center justify-center font-['Space_Grotesk'] font-extrabold text-xs shrink-0 ${getRankBadge(
                  user.rank
                )}`}
              >
                {user.rank}
              </div>
              <div className="w-10 h-10 rounded-xl bg-black/50 flex items-center justify-center text-xl shrink-0">
                {user.avatar}
              </div>
              <div className="min-w-0">
                <div className="font-['Space_Grotesk'] font-bold text-xs text-white truncate">
                  {user.name}
                </div>
                <div className="flex items-center gap-2 text-[10px] text-neutral-400 mt-0.5">
                  <span className="flex items-center gap-0.5 text-amber-300">
                    <Flame size={10} />
                    {user.streak}d
                  </span>
                  <span>• {user.badge}</span>
                </div>
              </div>
            </div>

            <div className="text-right shrink-0">
              <div className="font-['Space_Grotesk'] font-extrabold text-xs text-white">
                {user.score.toLocaleString()} PM
              </div>
              <div className="text-[10px] text-emerald-400 flex items-center justify-end gap-0.5">
                {user.rankChange > 0 && <TrendingUp size={10} />}
                <span>{user.savedPct}% saved</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
