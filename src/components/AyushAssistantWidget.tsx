import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Loader2,
  Mail,
  MessageCircle,
  Minus,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type { AppView } from '../types/academy';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  suggestedView?: AppView;
  suggestedLabel?: string;
  isError?: boolean;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Hello! Welcome to AYUSH UNIVERSE. How can I help you today?',
};

const QUICK_PROMPTS = [
  { label: 'Courses & Curriculum', prompt: 'What AYUSH courses and curriculum are available on AYUSH UNIVERSE?' },
  { label: 'PYQ Papers', prompt: 'How do I access University Exam PYQs and AIAPGET PYQs?' },
  { label: 'Mock Tests', prompt: 'Tell me about the NTA-style CBT mock tests and exam mode.' },
  { label: 'Notes & Login Help', prompt: 'Where can I find study notes and how do I sign in?' },
] as const;

const VIEW_LABELS: Partial<Record<AppView, string>> = {
  'course-first-bhms': 'First BHMS + AIAPGET Integrated Program',
  'course-second-bhms': 'Second BHMS + AIAPGET Integrated Program',
  'course-third-bhms': 'Third BHMS + AIAPGET Integrated Program',
  'course-final-bhms': 'Final BHMS + AIAPGET Integrated Program',
  'course-bhms-bridge': 'BHMS Bridge Course + AIAPGET Booster',
  'course-aiapget': 'Complete AIAPGET Target Preparation Program',
  cbdc: 'Explore Curriculum',
  notes: 'Open Study Notes',
  'university-pyqs': 'University Exam PYQs',
  'aiapget-pyq': 'AIAPGET PYQ Archive',
  tests: 'Open Mock Tests',
  aiapget: 'AIAPGET Prep Hub',
  mcq: 'MCQ Practice Bank',
  'clinical-cases': 'Clinical Cases',
  'practical-viva': 'Practical & Viva',
  revision: 'Revision Centre',
  'ai-assistant': 'AI Study Assistant',
  founder: 'Meet the Founder',
  dashboard: 'Open Dashboard',
  contact: 'Go to Contact Us',
  about: 'About AYUSH UNIVERSE',
  home: 'Back to Home',
};

export function AyushAssistantWidget() {
  const { activeView, setActiveView, firebaseUser } = useAcademy();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/site-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory
            .filter((m) => !m.isError)
            .slice(-8)
            .map((m) => ({ role: m.role, text: m.text })),
          activeView,
          isLoggedIn: Boolean(firebaseUser),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        suggestedView?: AppView | '';
        suggestedLabel?: string;
        error?: string;
      };

      if (!res.ok) {
        throw new Error(
          data.error ||
            'I am unable to reach the assistant right now. Please try again shortly or reach out via Contact Us.'
        );
      }

      const validView = data.suggestedView ? (data.suggestedView as AppView) : undefined;
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text:
          data.reply?.trim() ||
          'I am not certain about that detail. Please reach out to our team through Contact Us for direct guidance.',
        suggestedView: validView,
        suggestedLabel:
          data.suggestedLabel?.trim() || (validView ? VIEW_LABELS[validView] || 'Open Page' : undefined),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: unknown) {
      const errorText =
        err instanceof Error
          ? err.message
          : 'Something went wrong while connecting to AYUSH UNIVERSE Assistant. Please use Contact Us for direct assistance.';

      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          text: errorText,
          suggestedView: 'contact',
          suggestedLabel: 'Contact Us',
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setInput('');
  };

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 no-print flex flex-col items-end">
      {/* Expanded Chat Panel */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="AYUSH UNIVERSE Assistant"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[370px] max-h-[min(560px,calc(100vh-6.5rem))] rounded-[20px] bg-[#FBF9F3] dark:bg-[#101E17] border border-[#C6A253]/50 dark:border-[#2C4D3B] shadow-[0_24px_56px_-18px_rgba(11,40,24,0.48)] flex flex-col overflow-hidden"
        >
          {/* Forest Green & Subtle Gold Header */}
          <header className="bg-gradient-to-r from-[#0E3320] via-[#15452C] to-[#0E3320] text-white px-4 py-3.5 border-b border-[#C6A253]/40 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-full bg-white/12 border border-[#E4C983]/50 flex items-center justify-center text-[#F3DDA2] shrink-0">
                <Bot className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-[14px] font-bold tracking-tight text-white truncate">
                  AYUSH UNIVERSE Assistant
                </h2>
                <p className="text-[11px] text-[#D7EADC] truncate">
                  Courses, PYQs, Mock Tests &amp; Guidance
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="w-7 h-7 rounded-full hover:bg-white/12 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Minimize chat"
                aria-label="Minimize AYUSH UNIVERSE Assistant"
                className="w-7 h-7 rounded-full hover:bg-white/12 flex items-center justify-center text-white/85 hover:text-white transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Messages Area */}
          <div
            ref={listRef}
            className="flex-1 overflow-y-auto px-3.5 py-3.5 space-y-3 bg-[#FBF9F3] dark:bg-[#0D1A13]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-[1.55] whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#15432B] dark:bg-[#1F6F49] text-white rounded-br-sm shadow-xs'
                      : msg.isError
                        ? 'bg-[#FFF5EC] dark:bg-[#241B14] border border-[#E5B88B] dark:border-[#5C3D22] text-[#5C3414] dark:text-[#F5D3B3] rounded-bl-sm'
                        : 'bg-white dark:bg-[#14251C] border border-[#E2E9DC] dark:border-[#233B2E] text-[#15281E] dark:text-[#EDF4F0] rounded-bl-sm shadow-[0_2px_8px_-4px_rgba(14,51,32,0.12)]'
                  }`}
                >
                  {msg.text}

                  {msg.suggestedView && (
                    <div className="mt-2.5 pt-2 border-t border-[#E6EFE1] dark:border-[#243B2E]">
                      <button
                        type="button"
                        onClick={() => handleNavigate(msg.suggestedView!)}
                        className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#15432B] dark:text-[#E4C983] hover:underline underline-offset-4 cursor-pointer"
                      >
                        {msg.suggestedView === 'contact' ? (
                          <Mail className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5" />
                        )}
                        {msg.suggestedLabel || VIEW_LABELS[msg.suggestedView] || 'Open Page'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Quick Starter Chips (shown when conversation has only welcome message) */}
            {messages.length === 1 && !loading && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => void sendMessage(chip.prompt)}
                    className="px-3 py-1.5 rounded-full bg-white dark:bg-[#14261D] hover:bg-[#EEF4E8] dark:hover:bg-[#1B3527] border border-[#D4DFCD] dark:border-[#294435] hover:border-[#B8923E] text-[12px] font-medium text-[#15432B] dark:text-[#DCECE2] transition-colors cursor-pointer"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm bg-white dark:bg-[#14251C] border border-[#E2E9DC] dark:border-[#233B2E] px-3.5 py-2.5 text-[12.5px] text-ink-secondary">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#15432B] dark:text-[#E4C983]" />
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white dark:bg-[#111F18] border-t border-[#E5EBD9] dark:border-[#20362A] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about courses, PYQs, mock tests..."
              maxLength={1000}
              disabled={loading}
              aria-label="Message AYUSH UNIVERSE Assistant"
              className="flex-1 h-10 px-3.5 rounded-full bg-[#F7F5EE] dark:bg-[#0D1913] border border-[#DCE5D5] dark:border-[#243D30] focus:border-[#15432B] dark:focus:border-[#C6A253] focus:outline-none text-[13.5px] text-ink placeholder:text-ink-muted"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="w-10 h-10 rounded-full bg-[#15432B] hover:bg-[#0E331F] dark:bg-[#238659] dark:hover:bg-[#2C9B68] disabled:opacity-45 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Subtle Contact Us Footer Link */}
          <div className="px-3.5 py-2 bg-[#F5F2E8] dark:bg-[#0C1711] border-t border-[#E6EBD9] dark:border-[#1B2F24] flex items-center justify-between text-[11px] text-ink-muted shrink-0">
            <span>Academic navigation &amp; portal guide</span>
            <button
              type="button"
              onClick={() => handleNavigate('contact')}
              className="font-semibold text-[#15432B] dark:text-[#E4C983] hover:underline cursor-pointer"
            >
              Need human help? Contact Us
            </button>
          </div>
        </section>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close AYUSH UNIVERSE Assistant' : 'Open AYUSH UNIVERSE Assistant'}
        className="group inline-flex items-center gap-2.5 h-[50px] pl-3.5 pr-4 sm:pr-5 rounded-full bg-gradient-to-r from-[#0E3521] via-[#15472D] to-[#113C26] hover:from-[#0B2B1A] hover:to-[#154B30] text-white border border-[#D4B363]/65 shadow-[0_14px_30px_-10px_rgba(10,41,24,0.62)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A253]"
      >
        <span className="w-8 h-8 rounded-full bg-white/14 border border-[#E4C983]/50 flex items-center justify-center text-[#F3DFA6] shrink-0">
          {isOpen ? <X className="w-4 h-4" /> : <MessageCircle className="w-4 h-4" />}
        </span>
        <span className="font-display text-[13.5px] font-semibold tracking-tight whitespace-nowrap">
          {isOpen ? 'Close Chat' : 'Ask AYUSH Universe'}
        </span>
      </button>
    </div>
  );
}
