import React, { useState } from 'react';
import { Mentor } from '../types';
import { X, Sparkles, AlertTriangle, ShieldAlert } from 'lucide-react';

interface ReactionData {
  category: string;
  itemName: string;
  amount: number;
  catRemaining: number;
  daysLeft: number;
  status: 'good' | 'warn' | 'over';
  kpChange: number;
  kpAfter?: number;
  multiplierChange: number;
  line: string;
}

interface SpendingReactionPopupProps {
  reaction: ReactionData | null;
  mentor: Mentor;
  isOpen: boolean;
  onClose: () => void;
  customImage?: string;
}

export const SpendingReactionPopup: React.FC<SpendingReactionPopupProps> = ({
  reaction,
  mentor,
  isOpen,
  onClose,
  customImage
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!isOpen || !reaction) return null;

  const avatarSrc = customImage || mentor.avatarImage;

  const statusConfig = {
    good: {
      border: 'border-emerald-500/45',
      bg: 'from-emerald-950/70 via-[#0E0A16] to-black',
      badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
      label: 'Smart Spend',
      icon: Sparkles
    },
    warn: {
      border: 'border-amber-500/45',
      bg: 'from-amber-950/60 via-[#0E0A16] to-black',
      badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
      label: 'Warning Zone',
      icon: AlertTriangle
    },
    over: {
      border: 'border-rose-500/50',
      bg: 'from-rose-950/70 via-[#0E0A16] to-black',
      badge: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
      label: 'Budget Breached',
      icon: ShieldAlert
    }
  }[reaction.status];

  const StatusIcon = statusConfig.icon;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-5 animate-fadeIn">
      <div
        className={`w-full max-w-[346px] bg-gradient-to-b ${statusConfig.bg} border ${statusConfig.border} rounded-[32px] p-5 text-white shadow-2xl space-y-4 animate-scaleIn relative`}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
        >
          <X size={15} />
        </button>

        <div className="flex justify-center pt-1">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold ${statusConfig.badge}`}
          >
            <StatusIcon size={12} />
            {statusConfig.label}
          </span>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-white/20 bg-black flex items-center justify-center shadow-lg">
            {!imgFailed && avatarSrc ? (
              <img
                src={avatarSrc}
                alt={mentor.name}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-4xl">{mentor.avatarFallbackEmoji}</span>
            )}
          </div>
          <h3 className="font-['Space_Grotesk'] text-lg font-extrabold mt-3">{mentor.name} Reacts</h3>
          <p className="text-[11px] text-neutral-400">
            {reaction.itemName} • {reaction.category}
          </p>
        </div>

        <div className="bg-black/55 border border-white/10 rounded-2xl p-3.5 text-center">
          <p className="text-xs italic text-neutral-100 leading-relaxed">&ldquo;{reaction.line}&rdquo;</p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-3 text-center">
            <div className="text-[10px] text-neutral-400">PM Impact</div>
            <div
              className={`font-['Space_Grotesk'] font-extrabold text-sm mt-0.5 ${
                reaction.kpChange >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {reaction.kpChange >= 0 ? `+${reaction.kpChange}` : reaction.kpChange} PM
            </div>
          </div>

          <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-3 text-center">
            <div className="text-[10px] text-neutral-400">PM Balance</div>
            <div
              className={`font-['Space_Grotesk'] font-extrabold text-sm mt-0.5 ${
                (reaction.kpAfter ?? 0) < 0 ? 'text-rose-400' : 'text-purple-300'
              }`}
            >
              {reaction.kpAfter !== undefined ? `${reaction.kpAfter} PM` : `${reaction.multiplierChange.toFixed(1)}x`}
            </div>
          </div>

          <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-3 text-center">
            <div className="text-[10px] text-neutral-400">Category Left</div>
            <div className="font-['Space_Grotesk'] font-extrabold text-sm text-white mt-0.5">
              {reaction.catRemaining.toLocaleString()}
            </div>
          </div>

          <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-3 text-center">
            <div className="text-[10px] text-neutral-400">Days Left</div>
            <div className="font-['Space_Grotesk'] font-extrabold text-sm text-white mt-0.5">
              {reaction.daysLeft}d
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#7B2EFF] to-[#5A1FCC] hover:brightness-110 font-['Space_Grotesk'] font-bold text-sm shadow-[0_0_22px_rgba(123,46,255,0.45)] cursor-pointer transition"
        >
          Acknowledge & Continue
        </button>
      </div>
    </div>
  );
};
