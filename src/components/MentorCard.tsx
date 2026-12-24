import React, { useState } from 'react';
import { Mentor } from '../types';
import { Info, Check } from 'lucide-react';

interface MentorCardProps {
  mentor: Mentor;
  isSelected: boolean;
  onSelect: (mentorId: number) => void;
  onOpenInfo: (mentorId: number) => void;
  customImage?: string;
}

const THEME_GRADIENTS: Record<string, string> = {
  m1: 'from-[#1F1238] via-[#130B24] to-black border-purple-500/35',
  m2: 'from-[#2A0E36] via-[#170921] to-black border-fuchsia-500/35',
  m3: 'from-[#12163A] via-[#0B0D24] to-black border-indigo-500/35',
  m4: 'from-[#330D1B] via-[#1C0810] to-black border-rose-500/40'
};

export const MentorCard: React.FC<MentorCardProps> = ({
  mentor,
  isSelected,
  onSelect,
  onOpenInfo,
  customImage
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const avatarSrc = customImage || mentor.avatarImage;
  const themeGrad = THEME_GRADIENTS[mentor.themeClass] || THEME_GRADIENTS.m1;

  return (
    <div
      className={`rounded-3xl bg-gradient-to-br ${themeGrad} border p-4 space-y-3.5 transition ${
        isSelected ? 'ring-2 ring-[#7B2EFF] shadow-[0_0_28px_rgba(123,46,255,0.35)]' : ''
      }`}
    >
      <div className="flex items-start gap-3.5">
        <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-white/20 bg-black shrink-0 flex items-center justify-center">
          {!imgFailed && avatarSrc ? (
            <img
              src={avatarSrc}
              alt={mentor.name}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-3xl">{mentor.avatarFallbackEmoji}</span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-['Space_Grotesk'] font-extrabold text-lg text-white truncate">
              {mentor.name}
            </h3>
            <span
              className="px-2.5 py-0.5 rounded-full text-[10px] font-bold text-white border border-white/15 shrink-0"
              style={{ backgroundColor: `${mentor.color}33` }}
            >
              {mentor.diff} {mentor.diffStars}
            </span>
          </div>
          <p className="text-[11px] text-neutral-400 mt-0.5">{mentor.personality}</p>
        </div>
      </div>

      <div className="pl-3 py-1 border-l-2 text-xs italic text-neutral-200" style={{ borderColor: mentor.color }}>
        &ldquo;{mentor.quote}&rdquo;
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-black/45 border border-white/5 rounded-xl py-2 px-1">
          <div className="text-[9px] uppercase text-neutral-500">Daily</div>
          <div className="font-['Space_Grotesk'] text-xs font-extrabold text-emerald-400">
            +{mentor.dailyStreakPM} PM
          </div>
        </div>
        <div className="bg-black/45 border border-white/5 rounded-xl py-2 px-1">
          <div className="text-[9px] uppercase text-neutral-500">Weekly</div>
          <div className="font-['Space_Grotesk'] text-xs font-extrabold text-purple-300">
            +{mentor.weeklyStreakPM} PM
          </div>
        </div>
        <div className="bg-black/45 border border-white/5 rounded-xl py-2 px-1">
          <div className="text-[9px] uppercase text-neutral-500">Overspend</div>
          <div className="font-['Space_Grotesk'] text-xs font-extrabold text-rose-400">
            {mentor.penaltyPM > 0 ? `-${mentor.penaltyPM} PM` : '0 PM'}
          </div>
        </div>
      </div>

      <ul className="space-y-1 text-[11px] text-neutral-300">
        {mentor.rules.slice(0, 2).map((rule, i) => (
          <li key={i} className="flex items-start gap-1.5">
            <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: mentor.color }} />
            <span>{rule}</span>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          onClick={() => onOpenInfo(mentor.id)}
          className="py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-neutral-200 flex items-center justify-center gap-1.5 transition cursor-pointer"
        >
          <Info size={13} />
          <span>Behavior Info</span>
        </button>

        <button
          type="button"
          onClick={() => onSelect(mentor.id)}
          className={`py-2.5 rounded-xl text-xs font-['Space_Grotesk'] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
            isSelected
              ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-300'
              : 'bg-gradient-to-r from-[#7B2EFF] to-[#5A1FCC] hover:brightness-110 text-white'
          }`}
        >
          {isSelected ? (
            <>
              <Check size={13} />
              <span>Selected</span>
            </>
          ) : (
            <span>Select Mentor</span>
          )}
        </button>
      </div>
    </div>
  );
};
