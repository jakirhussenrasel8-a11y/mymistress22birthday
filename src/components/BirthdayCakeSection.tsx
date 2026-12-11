import { useState } from 'react';
import { Flame, RotateCcw, Sparkles } from 'lucide-react';
import { CAKE_WISH_CONTENT, SITE_CONFIG } from '../data/birthdayContent';
import { romanticAudio } from '../utils/audioPlayer';

interface BirthdayCakeSectionProps {
  onCelebrateBurst: () => void;
}

const CANDLE_X_POSITIONS = [96, 128, 160, 192, 224];

export function BirthdayCakeSection({ onCelebrateBurst }: BirthdayCakeSectionProps) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMadeCount, setWishMadeCount] = useState(0);

  const handleBlowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setWishMadeCount((c) => c + 1);
    onCelebrateBurst();
    romanticAudio.playWishSparkle();
  };

  const handleRelight = () => {
    setCandlesLit(true);
  };

  return (
    <section
      id="cake"
      className="py-14 sm:py-20 border-t border-[#B74D63]/14 bg-[#FAF0F2]/55"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-8">
        <div className="space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#6D4C56]">
            <span>{SITE_CONFIG.turningAgeBn}তম জন্মদিনের কেক</span>
            <span aria-hidden="true">·</span>
            <span className="font-display italic text-[#B74D63]">Make a Wish</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#2D161D]">
            চোখ বন্ধ করে একটা সুন্দর উইশ করো, ঊর্মি
          </h2>
          <p className="text-base text-[#6D4C56] max-w-xl mx-auto">
            {candlesLit
              ? 'তোমার ২২তম জন্মদিনের আলোয় ভরে উঠুক প্রতিটি স্বপ্ন—মোমবাতি নিভিয়ে তোমার সুন্দর উইশটি করে নাও।'
              : 'তোমার প্রতিটি মনের ইচ্ছা সত্যি হোক—শুভ ২২তম জন্মদিন!'}
          </p>
        </div>

        {/* Custom Illustrated SVG Birthday Cake */}
        <div className="mx-auto max-w-md bg-white rounded-3xl border border-[#B74D63]/18 p-6 sm:p-10 shadow-[0_20px_50px_-24px_rgba(150,56,77,0.2)]">
          <div className="relative mx-auto w-[280px] sm:w-[320px]">
            <svg
              viewBox="0 0 320 270"
              className="w-full h-auto overflow-visible"
              role="img"
              aria-label="ঊর্মির ২২তম জন্মদিনের কেক ও মোমবাতি"
            >
              <defs>
                <linearGradient id="cakePlate" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#F3E6EA" />
                  <stop offset="50%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#EBD8DF" />
                </linearGradient>
                <linearGradient id="tierBottom" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#FCE8EE" />
                  <stop offset="100%" stopColor="#F4CED9" />
                </linearGradient>
                <linearGradient id="tierTop" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#FFF7F4" />
                  <stop offset="100%" stopColor="#FBE0E7" />
                </linearGradient>
                <linearGradient id="roseDrip" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#D67C8E" />
                  <stop offset="100%" stopColor="#B74D63" />
                </linearGradient>
                <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF6B3" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#FFB347" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft shadow under plate */}
              <ellipse cx="160" cy="248" rx="126" ry="12" fill="#E8D2D9" opacity="0.55" />

              {/* Porcelain Cake Stand */}
              <path d="M135 224 L185 224 L196 244 L124 244 Z" fill="#EAD7DE" />
              <ellipse cx="160" cy="222" rx="128" ry="15" fill="url(#cakePlate)" stroke="#DFC4CE" strokeWidth="1.5" />

              {/* Bottom Cake Tier */}
              <rect x="58" y="152" width="204" height="68" rx="14" fill="url(#tierBottom)" stroke="#E5B9C7" strokeWidth="1.2" />
              {/* Bottom Frosting Scallops */}
              <path
                d="M58 164 Q75 178 92 164 Q109 178 126 164 Q143 178 160 164 Q177 178 194 164 Q211 178 228 164 Q245 178 262 164 L262 152 Q262 146 250 146 L70 146 Q58 146 58 152 Z"
                fill="#FFFFFF"
                opacity="0.92"
              />

              {/* Top Cake Tier */}
              <rect x="82" y="98" width="156" height="54" rx="12" fill="url(#tierTop)" stroke="#E5B9C7" strokeWidth="1.2" />

              {/* Rose Gold Drip Glaze on Top Tier */}
              <path
                d="M82 106 Q92 122 102 106 Q113 130 124 108 Q135 124 146 107 Q160 132 174 107 Q185 123 196 107 Q207 128 218 108 Q228 120 238 106 L238 98 Q238 92 226 92 L94 92 Q82 92 82 98 Z"
                fill="url(#roseDrip)"
              />

              {/* Decorative "২২" Badge on Cake Front */}
              <circle cx="160" cy="187" r="21" fill="#FFFBF9" stroke="#B74D63" strokeWidth="1.5" />
              <text
                x="160"
                y="194"
                textAnchor="middle"
                fill="#B74D63"
                fontSize="19"
                fontWeight="700"
              >
                ২২
              </text>

              {/* Little Berry & Pearl Accents */}
              <circle cx="94" cy="92" r="4.5" fill="#B74D63" />
              <circle cx="160" cy="90" r="5" fill="#D49B6A" />
              <circle cx="226" cy="92" r="4.5" fill="#B74D63" />

              {/* 5 Candles */}
              {CANDLE_X_POSITIONS.map((cx, idx) => (
                <g key={cx}>
                  {/* Candle Body */}
                  <rect
                    x={cx - 4.5}
                    y="56"
                    width="9"
                    height="36"
                    rx="3"
                    fill={idx % 2 === 0 ? '#F7D2DC' : '#FFF4E8'}
                    stroke="#D8A7B3"
                    strokeWidth="1"
                  />
                  {/* Diagonal stripe */}
                  <line
                    x1={cx - 4}
                    y1="72"
                    x2={cx + 4}
                    y2="65"
                    stroke="#B74D63"
                    strokeOpacity="0.35"
                    strokeWidth="2"
                  />
                  {/* Wick */}
                  <line x1={cx} y1="50" x2={cx} y2="56" stroke="#4E2A35" strokeWidth="1.5" />

                  {candlesLit ? (
                    <g>
                      <circle cx={cx} cy="40" r="16" fill="url(#flameGlow)" />
                      <path
                        d={`M${cx} 26 C${cx + 6} 35 ${cx + 6} 45 ${cx} 49 C${cx - 6} 45 ${cx - 6} 35 ${cx} 26 Z`}
                        fill="#FF9F33"
                        className="animate-flame"
                        style={{ animationDelay: `${idx * 120}ms` }}
                      />
                      <path
                        d={`M${cx} 33 C${cx + 3} 39 ${cx + 3} 45 ${cx} 47 C${cx - 3} 45 ${cx - 3} 39 ${cx} 33 Z`}
                        fill="#FFF6B3"
                        className="animate-flame"
                        style={{ animationDelay: `${idx * 120}ms` }}
                      />
                    </g>
                  ) : (
                    /* Gentle Smoke Curl after blowing out */
                    <g key={`smoke-${wishMadeCount}-${idx}`} className="animate-smoke">
                      <path
                        d={`M${cx} 48 Q${cx - 4} 38 ${cx + 2} 30 Q${cx + 6} 22 ${cx - 1} 15`}
                        fill="none"
                        stroke="#9F818B"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </g>
                  )}
                </g>
              ))}
            </svg>
          </div>

          {/* Interactive Cake Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {candlesLit ? (
              <button
                type="button"
                onClick={handleBlowCandles}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-[#B74D63] hover:bg-[#96384D] active:scale-[0.98] text-white font-semibold text-base transition-all duration-200 shadow-[0_12px_24px_-8px_rgba(183,77,99,0.45)] cursor-pointer whitespace-nowrap"
              >
                <Flame className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{CAKE_WISH_CONTENT.buttonBlowBn}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRelight}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#FAF0F2] hover:bg-[#F5E1E6] border border-[#B74D63]/25 text-[#2D161D] font-medium text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4 text-[#B74D63] shrink-0" aria-hidden="true" />
                <span>{CAKE_WISH_CONTENT.buttonRelightBn}</span>
              </button>
            )}
          </div>

          {/* Special Revealed 22nd Birthday Note */}
          {!candlesLit && (
            <div className="mt-7 pt-6 border-t border-[#B74D63]/16 text-center space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B74D63]">
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{CAKE_WISH_CONTENT.revealedTitleBn}</span>
              </div>
              <p className="text-sm sm:text-base text-[#2D161D] leading-relaxed">
                {CAKE_WISH_CONTENT.revealedNoteBn}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
