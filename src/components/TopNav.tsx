import { Volume2, VolumeX } from 'lucide-react';
import { SITE_CONFIG } from '../data/birthdayContent';

interface TopNavProps {
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export function TopNav({ isMusicPlaying, onToggleMusic }: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 h-14 bg-[#FFFBF9]/88 backdrop-blur-md border-b border-[#B74D63]/14">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#2D161D] whitespace-nowrap shrink-0"
        >
          {SITE_CONFIG.recipientNameBn} · {SITE_CONFIG.turningAgeBn}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6D4C56]"
        >
          <a
            href="#journey"
            className="hover:text-[#2D161D] hover:underline underline-offset-4 decoration-[#B74D63]/50 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            আমাদের গল্প
          </a>
          <a
            href="#memories"
            className="hover:text-[#2D161D] hover:underline underline-offset-4 decoration-[#B74D63]/50 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            স্মৃতির অ্যালবাম
          </a>
          <a
            href="#cake"
            className="hover:text-[#2D161D] hover:underline underline-offset-4 decoration-[#B74D63]/50 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            কেক ও উইশ
          </a>
          <a
            href="#letter"
            className="hover:text-[#2D161D] hover:underline underline-offset-4 decoration-[#B74D63]/50 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            ভালোবাসার চিঠি
          </a>
        </nav>

        {/* Zone 3: Single Primary Action (Music Play/Pause Toggle) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={isMusicPlaying}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] sm:min-h-[42px] px-4 py-2 rounded-full bg-[#FAF0F2] hover:bg-[#F5E1E6] border border-[#B74D63]/20 text-xs sm:text-sm font-medium text-[#2D161D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isMusicPlaying ? (
              <>
                <Volume2 className="w-4 h-4 text-[#B74D63] shrink-0" aria-hidden="true" />
                <span>মিউজিক বন্ধ</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-[#6D4C56] shrink-0" aria-hidden="true" />
                <span>মিউজিক চালু</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
