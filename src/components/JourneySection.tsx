import { useEffect, useState } from 'react';
import { SITE_CONFIG, TIMELINE_MILESTONES } from '../data/birthdayContent';
import { getLoveDurationStats, toBengaliDigits } from '../utils/bengaliFormat';
import { ResilientImage } from './ResilientImage';

export function JourneySection() {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  const stats = getLoveDurationStats(
    SITE_CONFIG.relationshipStartIso,
    SITE_CONFIG.birthdayIso,
    nowMs,
  );

  return (
    <section id="journey" className="py-14 sm:py-20 border-t border-[#B74D63]/14 bg-[#FAF0F2]/55">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Section Heading */}
        <div className="max-w-2xl space-y-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#6D4C56]">
            <span>{SITE_CONFIG.relationshipStartDisplayBn} থেকে শুরু</span>
            <span aria-hidden="true">·</span>
            <span className="font-display italic text-[#B74D63]">Our Journey</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#2D161D]">
            আমাদের একসাথে পথচলার হিসাব ও গল্প
          </h2>
          <p className="text-base text-[#6D4C56] leading-relaxed">
            ক্যালেন্ডারের প্রতিটি পাতা উল্টে যাওয়ার সাথে সাথে আমাদের ছোট্ট গল্পটা আরও গভীর হচ্ছে। শুরু হয়েছিল ১৫ অক্টোবর ২০২৬—আর আজও প্রতিটি দিন ঠিক প্রথম দিনের মতোই সুন্দর।
          </p>
        </div>

        {/* Live Love Counter + Featured Story Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-3xl overflow-hidden bg-white p-2.5 border border-[#B74D63]/16">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full rounded-[18px] overflow-hidden">
              <ResilientImage
                src={SITE_CONFIG.journeyFeaturedImageSrc}
                alt={SITE_CONFIG.journeyFeaturedImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-3xl border border-[#B74D63]/16 p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#B74D63]">
                ভালোবাসার সময় গণনা
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2D161D]">
                ১৫ অক্টোবর ২০২৬ থেকে এখন পর্যন্ত
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 py-4 border-y border-[#B74D63]/12">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#B74D63] tabular-nums">
                  {toBengaliDigits(stats.totalDays)}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-[#6D4C56]">মোট দিন</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#2D161D] tabular-nums">
                  {toBengaliDigits(stats.totalWeeks)}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-[#6D4C56]">
                  সপ্তাহ {stats.remainingDaysAfterWeeks > 0 ? `+ ${toBengaliDigits(stats.remainingDaysAfterWeeks)} দিন` : ''}
                </div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#2D161D] tabular-nums">
                  {toBengaliDigits(stats.approxMonths)}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-[#6D4C56]">প্রায় মাস</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#2D161D] tabular-nums">
                  {toBengaliDigits(stats.totalHours.toLocaleString('en-US'))}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-[#6D4C56]">ঘণ্টা একসাথে</div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#6D4C56] leading-relaxed">
              তোমার ২২তম জন্মদিনে ({SITE_CONFIG.birthdayDisplayBn}) আমাদের একসাথে পথচলার পূর্ণ হবে ঠিক{' '}
              <span className="font-semibold text-[#2D161D] tabular-nums">
                {toBengaliDigits(stats.daysOnBirthday)} দিন
              </span>
              । সময়ের হিসেবে ছোট হলেও, ভালোবাসার গভীরতায় প্রতিটি দিন অমূল্য।
            </p>
          </div>
        </div>

        {/* Sweet Milestone Timeline (Editorial Numbering, Clean Hairline Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-2">
          {TIMELINE_MILESTONES.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-white border border-[#B74D63]/16 p-6 sm:p-7 space-y-3 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-[#6D4C56]">
                <span className="font-semibold text-[#B74D63] tabular-nums">
                  {item.indexLabel} {item.dateBn}
                </span>
                <span>{item.locationBn}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#2D161D]">
                {item.titleBn}
              </h3>
              <p className="text-sm sm:text-base text-[#6D4C56] leading-relaxed">
                {item.descriptionBn}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
