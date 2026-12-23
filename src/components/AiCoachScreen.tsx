import React, { useState, useRef, useEffect } from 'react';
import { Mentor, ChatMessage } from '../types';
import { ArrowLeft, Send, Mic, MicOff, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface AiCoachScreenProps {
  mentor: Mentor;
  currencySymbol: string;
  balance: number;
  pmLeft: number;
  pmTotal: number;
  goalTitle: string;
  goalProgress: number;
  kp: number;
  multiplier: number;
  streak: number;
  onNavigate: (screen: any) => void;
  customImage?: string;
}

const SUGGESTION_CHIPS = [
  'Can I afford a boba today?',
  'How do I hit my goal faster?',
  'Roast my recent spending',
  'Give me a 7-day saving plan'
];

export const AiCoachScreen: React.FC<AiCoachScreenProps> = ({
  mentor,
  currencySymbol,
  balance,
  pmLeft,
  pmTotal,
  goalTitle,
  goalProgress,
  kp,
  multiplier,
  streak,
  onNavigate,
  customImage
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: `${mentor.lines.good} You currently have ${currencySymbol}${pmLeft.toLocaleString()} left in your pocket money pool and a ${streak}-day streak. What's on your mind?`,
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [tone, setTone] = useState<'mentor' | 'neutral'>('mentor');
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [listening, setListening] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const avatarSrc = customImage || mentor.avatarImage;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const speakText = (text: string) => {
    if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = mentor.id === 2 || mentor.id === 4 ? 1.1 : 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: 'u_' + Date.now(),
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          tone,
          mentor: {
            name: mentor.name,
            personality: mentor.personality,
            quote: mentor.quote
          },
          userData: {
            currency: currencySymbol,
            balance,
            pmLeft,
            pmTotal,
            goalTitle,
            goalProgress,
            kp,
            multiplier,
            streak
          }
        })
      });

      const data = await res.json();
      const replyText =
        data?.reply ||
        `${mentor.lines.warn} Keep an eye on your ${currencySymbol}${pmLeft.toLocaleString()} allowance.`;

      setMessages((prev) => [
        ...prev,
        {
          id: 'b_' + Date.now(),
          sender: 'bot',
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      speakText(replyText);
    } catch {
      const fallbackText = `${mentor.lines.good} Try trimming one impulse buy today to protect "${goalTitle}".`;
      setMessages((prev) => [
        ...prev,
        {
          id: 'b_' + Date.now(),
          sender: 'bot',
          text: fallbackText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      speakText(fallbackText);
    } finally {
      setLoading(false);
    }
  };

  const toggleMic = () => {
    const SpeechRec = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (!SpeechRec) return;

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setInput(transcript);
        sendMessage(transcript);
      }
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  return (
    <div className="h-full bg-black text-white flex flex-col animate-fadeIn">
      <div className="pt-8 px-4 pb-3 border-b border-white/10 bg-[#0B0714]/95 backdrop-blur-xl flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <ArrowLeft size={16} />
          </button>
          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-purple-400/50 bg-[#1a102b] shrink-0 flex items-center justify-center">
            {!imgFailed && avatarSrc ? (
              <img
                src={avatarSrc}
                alt={mentor.name}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-lg">{mentor.avatarFallbackEmoji}</span>
            )}
          </div>
          <div className="min-w-0">
            <h1 className="font-['Space_Grotesk'] font-bold text-sm truncate flex items-center gap-1">
              <span>{mentor.name} AI</span>
              <Sparkles size={12} className="text-purple-400" />
            </h1>
            <p className="text-[10px] text-purple-300 truncate">{mentor.diff} Coach</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setTone((t) => (t === 'mentor' ? 'neutral' : 'mentor'))}
            className="px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[10px] font-bold text-purple-200 hover:bg-white/10 transition cursor-pointer"
          >
            {tone === 'mentor' ? 'Mentor Voice' : 'Neutral'}
          </button>
          <button
            type="button"
            onClick={() => {
              if (voiceEnabled && 'speechSynthesis' in window) window.speechSynthesis.cancel();
              setVoiceEnabled((v) => !v);
            }}
            className={`w-8 h-8 rounded-xl flex items-center justify-center border transition cursor-pointer ${
              voiceEnabled
                ? 'bg-[#7B2EFF]/25 border-purple-400 text-purple-200'
                : 'bg-white/5 border-white/10 text-neutral-400'
            }`}
            aria-label="Toggle voice output"
          >
            {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  isUser
                    ? 'bg-gradient-to-r from-[#7B2EFF] to-[#5A1FCC] text-white rounded-br-sm'
                    : 'bg-white/[0.06] border border-purple-500/20 text-neutral-100 rounded-bl-sm'
                }`}
              >
                <p>{msg.text}</p>
                <div className="text-[9px] mt-1 opacity-60 text-right">{msg.timestamp}</div>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white/[0.06] border border-purple-500/20 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce [animation-delay:120ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce [animation-delay:240ms]" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="px-4 pt-2 pb-24 border-t border-white/10 bg-black/95 space-y-2.5 shrink-0">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {SUGGESTION_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => sendMessage(chip)}
              className="px-3 py-1.5 rounded-full bg-purple-500/15 border border-purple-500/30 text-[11px] text-purple-200 whitespace-nowrap hover:bg-purple-500/25 transition cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={toggleMic}
            className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 transition cursor-pointer ${
              listening
                ? 'bg-rose-500/25 border-rose-400 text-rose-300'
                : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10'
            }`}
            aria-label="Voice input"
          >
            {listening ? <MicOff size={16} /> : <Mic size={16} />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask ${mentor.name} anything...`}
            className="flex-1 bg-white/[0.06] border border-white/10 focus:border-[#7B2EFF] rounded-2xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none"
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#7B2EFF] to-[#5A1FCC] disabled:opacity-40 flex items-center justify-center shrink-0 shadow-[0_0_18px_rgba(123,46,255,0.45)] cursor-pointer transition"
            aria-label="Send message"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};
