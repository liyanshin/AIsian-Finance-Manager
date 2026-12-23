import React, { useState, useEffect } from 'react';
import { Mentor } from '../types';
import { X, ShieldAlert, Gift, AlertTriangle, Edit3, MessageSquare } from 'lucide-react';

interface MentorInfoModalProps {
  mentor: Mentor | null;
  isOpen: boolean;
  onClose: () => void;
  onSelect: (mentorId: number) => void;
  customImage?: string;
  onUpdateCustomImage?: (mentorId: number, url: string) => void;
}

export const MentorInfoModal: React.FC<MentorInfoModalProps> = ({
  mentor,
  isOpen,
  onClose,
  onSelect,
  customImage,
  onUpdateCustomImage
}) => {
  const [editingUrl, setEditingUrl] = useState(false);
  const [urlDraft, setUrlDraft] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setUrlDraft(customImage || '');
    setImgFailed(false);
    setEditingUrl(false);
  }, [mentor?.id, customImage, isOpen]);

  if (!isOpen || !mentor) return null;

  const avatarSrc = customImage || mentor.avatarImage;

  const handleSaveUrl = () => {
    if (onUpdateCustomImage) {
      onUpdateCustomImage(mentor.id, urlDraft.trim());
    }
    setImgFailed(false);
    setEditingUrl(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="w-full max-w-[366px] max-h-[88vh] overflow-y-auto no-scrollbar bg-[#0D0817] border border-purple-500/35 rounded-[32px] p-5 text-white space-y-5 animate-scaleIn">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-widest text-purple-300 font-bold">
            Mentor Dossier
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex flex-col items-center text-center space-y-2.5">
          <div className="relative w-24 h-24 rounded-3xl overflow-hidden border-2 border-white/20 bg-black flex items-center justify-center shadow-[0_0_30px_rgba(123,46,255,0.35)]">
            {!imgFailed && avatarSrc ? (
              <img
                src={avatarSrc}
                alt={mentor.name}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-5xl">{mentor.avatarFallbackEmoji}</span>
            )}
          </div>

          <div>
            <h2 className="font-['Space_Grotesk'] text-2xl font-extrabold">{mentor.name}</h2>
            <p className="text-xs text-purple-300 font-semibold">
              {mentor.diff} Mode {mentor.diffStars}
            </p>
          </div>

          {onUpdateCustomImage && (
            <button
              type="button"
              onClick={() => setEditingUrl((v) => !v)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] text-neutral-300 cursor-pointer"
            >
              <Edit3 size={11} />
              <span>{editingUrl ? 'Cancel URL Edit' : 'Customize Portrait URL'}</span>
            </button>
          )}

          {editingUrl && (
            <div className="w-full flex gap-2 pt-1">
              <input
                type="url"
                value={urlDraft}
                onChange={(e) => setUrlDraft(e.target.value)}
                placeholder="https://i.ibb.co/..."
                className="flex-1 bg-black/60 border border-white/15 focus:border-[#7B2EFF] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSaveUrl}
                className="px-3 py-2 rounded-xl bg-[#7B2EFF] text-xs font-bold cursor-pointer"
              >
                Save
              </button>
            </div>
          )}
        </div>

        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-3.5 space-y-1.5">
          <div className="text-xs font-bold text-purple-300">Behavioral Personality</div>
          <p className="text-xs text-neutral-300 leading-relaxed">{mentor.behaviorDetails.overview}</p>
        </div>

        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-3.5 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
            <ShieldAlert size={14} />
            <span>Spending Block & Warning Protocol</span>
          </div>
          <ul className="space-y-1.5 text-xs text-neutral-300">
            {mentor.behaviorDetails.spendingRules.map((rule, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
              <Gift size={14} />
              <span>Rewards System</span>
            </div>
            <p className="text-xs text-neutral-200">{mentor.behaviorDetails.rewardsExplanation}</p>
          </div>

          <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-300">
              <AlertTriangle size={14} />
              <span>Penalty Rules</span>
            </div>
            <p className="text-xs text-neutral-200">{mentor.behaviorDetails.penaltiesExplanation}</p>
          </div>
        </div>

        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-3.5 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-purple-300">
            <MessageSquare size={14} />
            <span>Voice & Reactions Preview</span>
          </div>
          <div className="space-y-1.5 text-[11px]">
            <p className="text-emerald-300">Good: &ldquo;{mentor.lines.good}&rdquo;</p>
            <p className="text-amber-300">Warn: &ldquo;{mentor.lines.warn}&rdquo;</p>
            <p className="text-rose-300">Over: &ldquo;{mentor.lines.over}&rdquo;</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onSelect(mentor.id);
            onClose();
          }}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7B2EFF] to-[#5A1FCC] hover:brightness-110 font-['Space_Grotesk'] font-bold text-sm shadow-[0_0_24px_rgba(123,46,255,0.45)] cursor-pointer transition"
        >
          Choose {mentor.name}
        </button>
      </div>
    </div>
  );
};
