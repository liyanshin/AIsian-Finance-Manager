import React, { useState } from 'react';
import { Mentor, Currency } from '../types';
import {
  ArrowLeft,
  ChevronRight,
  Globe,
  Moon,
  Bell,
  Fingerprint,
  Image as ImageIcon,
  Crown,
  LogOut
} from 'lucide-react';

interface ProfileScreenProps {
  mentor: Mentor;
  kp: number;
  multiplier: number;
  streak: number;
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  onNavigate: (screen: any) => void;
  customMentorImages?: Record<number, string>;
  onUpdateCustomImage?: (mentorId: number, url: string) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  mentor,
  kp,
  multiplier,
  streak,
  currency,
  onNavigate,
  customMentorImages,
  onUpdateCustomImage
}) => {
  const [darkMode, setDarkMode] = useState(true);
  const [pushReminders, setPushReminders] = useState(true);
  const [biometrics, setBiometrics] = useState(false);
  const [customUrl, setCustomUrl] = useState(customMentorImages?.[mentor.id] || '');
  const [imgFailed, setImgFailed] = useState(false);

  const avatarSrc = customMentorImages?.[mentor.id] || mentor.avatarImage;

  const handleApplyCustomUrl = () => {
    if (!onUpdateCustomImage) return;
    onUpdateCustomImage(mentor.id, customUrl.trim());
    setImgFailed(false);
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
          <h1 className="font-['Space_Grotesk'] text-xl font-extrabold">Profile & HQ</h1>
          <p className="text-xs text-neutral-400">Mentor customization & preferences</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-[#7B2EFF]/25 via-[#1A0D33] to-black border border-purple-500/35 rounded-3xl p-5 space-y-4">
        <div className="flex items-center gap-3.5">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-purple-400/60 bg-black shrink-0 flex items-center justify-center shadow-[0_0_24px_rgba(123,46,255,0.4)]">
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

          <div className="min-w-0 flex-1">
            <h2 className="font-['Space_Grotesk'] font-extrabold text-lg truncate">
              AIsian Finance User
            </h2>
            <p className="text-xs text-neutral-400">@aisian_finance • Level 7</p>
            <div className="inline-flex items-center gap-1 mt-1.5 px-2.5 py-0.5 rounded-full bg-[#7B2EFF]/25 border border-purple-400/30 text-[10px] font-bold text-purple-200">
              <Crown size={10} />
              <span>{mentor.name} Active</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center">
          <div className="bg-black/40 rounded-2xl py-2.5 px-2">
            <div className={`font-['Space_Grotesk'] font-extrabold text-sm ${kp < 0 ? 'text-rose-400' : 'text-amber-300'}`}>
              {kp.toLocaleString()}
            </div>
            <div className="text-[10px] text-neutral-400">PM Score</div>
          </div>
          <div className="bg-black/40 rounded-2xl py-2.5 px-2">
            <div className="font-['Space_Grotesk'] font-extrabold text-sm text-purple-300">
              {multiplier.toFixed(1)}x
            </div>
            <div className="text-[10px] text-neutral-400">Multiplier</div>
          </div>
          <div className="bg-black/40 rounded-2xl py-2.5 px-2">
            <div className="font-['Space_Grotesk'] font-extrabold text-sm text-emerald-400">
              {streak}d
            </div>
            <div className="text-[10px] text-neutral-400">Streak</div>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        <h3 className="font-['Space_Grotesk'] font-bold text-xs uppercase tracking-wider text-neutral-400 px-1">
          Preferences
        </h3>

        <button
          type="button"
          onClick={() => onNavigate('mentor-select')}
          className="w-full bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 rounded-2xl p-4 flex items-center justify-between transition cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center">
              <Crown size={16} />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-white">Switch Mentor Character</div>
              <div className="text-[10px] text-neutral-400">Brother • Sister • Father • Mother</div>
            </div>
          </div>
          <ChevronRight size={16} className="text-neutral-500" />
        </button>

        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            <ImageIcon size={15} className="text-purple-400" />
            <span>Custom Character Images Host</span>
          </div>
          <p className="text-[10px] text-neutral-400">
            Override {mentor.name}&rsquo;s portrait with a direct image URL
          </p>
          <div className="flex gap-2">
            <input
              type="url"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              placeholder="https://i.ibb.co/..."
              className="flex-1 bg-black/60 border border-white/10 focus:border-[#7B2EFF] rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleApplyCustomUrl}
              className="px-3 py-2 rounded-xl bg-[#7B2EFF] hover:bg-[#8B46FF] text-xs font-bold cursor-pointer transition"
            >
              Save
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('currency-select')}
          className="w-full bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 rounded-2xl p-4 flex items-center justify-between transition cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center">
              <Globe size={16} />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-white">Base Wallet Currency</div>
              <div className="text-[10px] text-neutral-400">Currently set to {currency}</div>
            </div>
          </div>
          <ChevronRight size={16} className="text-neutral-500" />
        </button>

        {[
          {
            label: 'Dark Theme Mode',
            desc: 'Royal purple neon interface',
            icon: Moon,
            active: darkMode,
            toggle: () => setDarkMode((v) => !v)
          },
          {
            label: 'Push Reminders',
            desc: 'Daily mentor spending check-in',
            icon: Bell,
            active: pushReminders,
            toggle: () => setPushReminders((v) => !v)
          },
          {
            label: 'Biometric Unlock',
            desc: 'Protect wallet with Face/Touch ID',
            icon: Fingerprint,
            active: biometrics,
            toggle: () => setBiometrics((v) => !v)
          }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={item.toggle}
              className="w-full bg-white/[0.04] border border-white/10 rounded-2xl p-4 flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-3 text-left">
                <div className="w-9 h-9 rounded-xl bg-white/5 text-purple-300 flex items-center justify-center">
                  <Icon size={16} />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{item.label}</div>
                  <div className="text-[10px] text-neutral-400">{item.desc}</div>
                </div>
              </div>
              <div className={`w-11 h-6 rounded-full p-0.5 transition ${item.active ? 'bg-[#7B2EFF]' : 'bg-white/15'}`}>
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    item.active ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </div>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onNavigate('auth')}
          className="w-full bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 rounded-2xl p-4 flex items-center justify-center gap-2 text-xs font-bold text-rose-300 transition cursor-pointer mt-2"
        >
          <LogOut size={15} />
          <span>Sign Out to Login Page</span>
        </button>
      </div>
    </div>
  );
};
