import { Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/birthdayContent';

interface SurpriseCurtainProps {
  isOpen: boolean;
  onUnlock: () => void;
}

export function SurpriseCurtain({ isOpen, onUnlock }: SurpriseCurtainProps) {
  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 flex items-center justify-center px-6 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isOpen
          ? 'opacity-100 pointer-events-auto translate-y-0'
          : 'opacity-0 pointer-events-none -translate-y-6'
      }`}
      style={{
        background:
          'radial-gradient(circle at 25% 20%, rgba(246, 208, 220, 0.72), transparent 50%), radial-gradient(circle at 80% 80%, rgba(251, 228, 216, 0.8), transparent 52%), #FFF9F7',
      }}
    >
      <div className="max-w-lg w-full text-center space-y-7 bg-white/85 backdrop-blur-md border border-[#B74D63]/18 rounded-3xl px-7 py-10 sm:px-12 sm:py-14 shadow-[0_24px_60px_-20px_rgba(150,56,77,0.16)]">
        {/* Delicate rose-gold wax seal emblem */}
        <div className="mx-auto w-16 h-16 rounded-full bg-[#FAF0F2] border border-[#B74D63]/25 flex items-center justify-center text-[#B74D63]">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        <div className="space-y-3">
          <p className="text-xs sm:text-sm font-medium text-[#6D4C56] tracking-wide">
            {SITE_CONFIG.birthdayDisplayBn} <span aria-hidden="true">·</span> {SITE_CONFIG.turningAgeBn}তম জন্মদিন
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#2D161D] leading-snug">
            প্রিয় {SITE_CONFIG.recipientNameBn},
            <span className="block font-normal text-xl sm:text-2xl text-[#6D4C56] mt-2">
              তোমার জন্য একটি ছোট্ট উপহার অপেক্ষা করছে
            </span>
          </h1>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onUnlock}
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 rounded-full bg-[#B74D63] hover:bg-[#96384D] active:scale-[0.98] text-white font-semibold text-base transition-all duration-200 shadow-[0_12px_28px_-8px_rgba(183,77,99,0.45)] cursor-pointer whitespace-nowrap"
          >
            <span>ঊর্মির জন্য একটি ছোট্ট সারপ্রাইজ</span>
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
