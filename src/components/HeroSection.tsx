import { useEffect, useState } from 'react';
import { Cake, PartyPopper } from 'lucide-react';
import { SITE_CONFIG } from '../data/birthdayContent';
import {
  getBirthdayCountdown,
  getLoveDurationStats,
  padTwoBengali,
  toBengaliDigits,
} from '../utils/bengaliFormat';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const countdown = getBirthdayCountdown(SITE_CONFIG.birthdayIso, nowMs);
  const loveStats = getLoveDurationStats(
    SITE_CONFIG.relationshipStartIso,
    SITE_CONFIG.birthdayIso,
    nowMs,
  );

  const showCelebration = countdown.isBirthdayReached;

  return (
    <section id="hero" className="relative pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Headline + Live Countdown */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8 py-2">
            <div className="space-y-5">
              {/* Unboxed Metadata Kicker (Zero-Pill Discipline) */}
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#6D4C56]">
                <span>{SITE_CONFIG.birthdayDisplayBn}</span>
                <span aria-hidden="true">·</span>
                <span>{SITE_CONFIG.turningAgeBn}তম জন্মদিন</span>
                <span aria-hidden="true">·</span>
                <span className="font-display italic text-[#B74D63]">
                  Happy 22nd Birthday {SITE_CONFIG.recipientNameEn}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#2D161D] leading-[1.2]">
                {showCelebration ? (
                  <>
                    শুভ ২২তম জন্মদিন,
                    <span className="block text-[#B74D63] mt-1">
                      আমার প্রিয় {SITE_CONFIG.recipientNameBn}
                    </span>
                  </>
                ) : (
                  <>
                    তোমার {SITE_CONFIG.turningAgeBn}তম জন্মদিনের
                    <span className="block text-[#B74D63] mt-1">
                      প্রহর গোনা শুরু, {SITE_CONFIG.recipientNameBn}
                    </span>
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-[#6D4C56] leading-relaxed max-w-xl">
                {showCelebration
                  ? 'আজ ৩ জানুয়ারী ২০২৭—তোমার জীবনের সুন্দর ২২তম বছরে পা রাখার দিন। প্রতিটি মুহূর্তে তোমার হাসিটা যেন এমনই উজ্জ্বল আর নির্মল থাকে।'
                  : '১৫ অক্টোবর ২০২৬ থেকে আমাদের একসাথে পথচলা শুরু। সামনেই ৩ জানুয়ারী ২০২৭—তোমার ২২তম জন্মদিনকে ঘিরে আমার ছোট্ট ভালোবাসার আয়োজন।'}
              </p>
            </div>

            {/* Live Countdown or Celebratory State */}
            <div className="space-y-4">
              {showCelebration ? (
                <div className="rounded-2xl bg-white border border-[#B74D63]/22 p-6 sm:p-7 shadow-[0_14px_34px_-16px_rgba(150,56,77,0.16)] space-y-3">
                  <div className="flex items-center gap-2.5 text-[#B74D63] font-semibold text-base sm:text-lg">
                    <PartyPopper className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>আজ সেই বিশেষ দিন — শুভ জন্মদিন ঊর্মি!</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#6D4C56] leading-relaxed">
                    {toBengaliDigits(22)} বছরের এই নতুন অধ্যায়ে তোমার জন্য রইলো অফুরন্ত ভালোবাসা, সুস্থতা আর অগণিত হাসির মুহূর্ত। নিচে গিয়ে তোমার জন্মদিনের কেকের মোমবাতি নেভাও!
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <p className="text-xs sm:text-sm font-medium text-[#6D4C56]">
                    জন্মদিনের বাকি সময় · {SITE_CONFIG.birthdayDisplayBn}
                  </p>
                  <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-xl">
                    {[
                      { label: 'দিন', value: padTwoBengali(countdown.days) },
                      { label: 'ঘণ্টা', value: padTwoBengali(countdown.hours) },
                      { label: 'মিনিট', value: padTwoBengali(countdown.minutes) },
                      { label: 'সেকেন্ড', value: padTwoBengali(countdown.seconds) },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="rounded-2xl bg-white border border-[#B74D63]/16 py-3.5 px-2 sm:py-4 sm:px-4 text-center shadow-[0_10px_28px_-16px_rgba(150,56,77,0.14)]"
                      >
                        <div className="text-2xl sm:text-4xl font-bold text-[#2D161D] tabular-nums leading-none">
                          {unit.value}
                        </div>
                        <div className="mt-1.5 text-xs sm:text-sm font-medium text-[#6D4C56]">
                          {unit.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Primary CTA */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#cake"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-[#B74D63] hover:bg-[#96384D] active:scale-[0.98] text-white font-semibold text-sm sm:text-base transition-all duration-200 whitespace-nowrap"
                >
                  <Cake className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>কেকের মোমবাতি নেভাও</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Stretched Editorial Visual Frame */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] rounded-3xl overflow-hidden bg-white p-2.5 border border-[#B74D63]/18 shadow-[0_22px_50px_-22px_rgba(150,56,77,0.2)]">
              <div className="w-full h-full rounded-[18px] overflow-hidden relative">
                <ResilientImage
                  src={SITE_CONFIG.heroImageSrc}
                  alt={SITE_CONFIG.heroImageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2D161D]/80 via-[#2D161D]/35 to-transparent p-5 sm:p-6">
                  <p className="font-display italic text-white/90 text-sm">
                    For {SITE_CONFIG.recipientNameEn} · {SITE_CONFIG.birthdayDisplayEn}
                  </p>
                  <p className="text-white font-semibold text-base sm:text-lg mt-0.5">
                    সকালের আলোয় তোমার জন্য শুভেচ্ছা
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Relationship & Milestone Summary Strip */}
        <div className="mt-10 sm:mt-14 pt-8 border-t border-[#B74D63]/16 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-xs sm:text-sm text-[#6D4C56]">আমাদের পথচলা শুরু</p>
            <p className="mt-1 text-xl sm:text-2xl font-bold text-[#2D161D] tabular-nums">
              {SITE_CONFIG.relationshipStartDisplayBn}
            </p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-[#6D4C56]">আজ অবধি একসাথে</p>
            <p className="mt-1 text-xl sm:text-2xl font-bold text-[#B74D63] tabular-nums">
              {toBengaliDigits(loveStats.totalDays)} দিন
            </p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-[#6D4C56]">৩ জানুয়ারী হবে একসাথে</p>
            <p className="mt-1 text-xl sm:text-2xl font-bold text-[#2D161D] tabular-nums">
              {toBengaliDigits(loveStats.daysOnBirthday)} দিন
            </p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-[#6D4C56]">নতুন বয়স ও অধ্যায়</p>
            <p className="mt-1 text-xl sm:text-2xl font-bold text-[#2D161D] tabular-nums">
              {SITE_CONFIG.turningAgeBn} বছর পূর্ণ
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
