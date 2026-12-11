import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { POLAROID_MEMORIES, type PolaroidMemory } from '../data/birthdayContent';
import { ResilientImage } from './ResilientImage';

export function MemoryGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeMemory: PolaroidMemory | null =
    activeIndex !== null ? POLAROID_MEMORIES[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % POLAROID_MEMORIES.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + POLAROID_MEMORIES.length) % POLAROID_MEMORIES.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  return (
    <section id="memories" className="py-14 sm:py-20 border-t border-[#B74D63]/14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#6D4C56]">
              <span>ফ্রেমে বন্দী মুহূর্ত</span>
              <span aria-hidden="true">·</span>
              <span className="font-display italic text-[#B74D63]">Polaroid Memories</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#2D161D]">
              আমাদের ছোট ছোট স্মৃতির অ্যালবাম
            </h2>
            <p className="text-base text-[#6D4C56]">
              আমাদের একসাথে কাটানো প্রিয় কিছু মুহূর্তের ফ্রেম, যা হৃদয়ের খুব কাছের।
            </p>
          </div>
        </div>

        {/* Polaroid Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {POLAROID_MEMORIES.map((memory, idx) => (
            <button
              key={memory.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group text-left bg-white p-3.5 pb-6 rounded-xl border border-[#B74D63]/18 shadow-[0_14px_30px_-18px_rgba(45,22,29,0.22)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${memory.tiltClass} hover:rotate-0 hover:-translate-y-1.5 cursor-pointer focus-visible:rotate-0`}
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#FAF0F2]">
                <ResilientImage
                  src={memory.imageSrc}
                  alt={memory.imageAlt}
                  fallbackTitle={memory.captionBn}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="pt-4 px-1 space-y-1">
                <p className="text-xs text-[#6D4C56] tabular-nums">{memory.dateBn}</p>
                <h3 className="text-base font-semibold text-[#2D161D] leading-snug">
                  {memory.captionBn}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activeMemory && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeMemory.captionBn}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 bg-[#1B0C11]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#B74D63]/20"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="বন্ধ করো"
              className="absolute top-3 right-3 z-10 w-11 h-11 rounded-full bg-white/95 text-[#2D161D] hover:bg-[#FAF0F2] flex items-center justify-center shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[4/3] bg-[#FAF0F2]">
              <ResilientImage
                src={activeMemory.imageSrc}
                alt={activeMemory.imageAlt}
                fallbackTitle={activeMemory.captionBn}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#B74D63] font-medium tabular-nums">
                  {activeMemory.dateBn}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="আগের স্মৃতি"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + POLAROID_MEMORIES.length) %
                          POLAROID_MEMORIES.length,
                      )
                    }
                    className="w-10 h-10 rounded-full border border-[#B74D63]/25 hover:bg-[#FAF0F2] flex items-center justify-center text-[#2D161D] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="পরের স্মৃতি"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % POLAROID_MEMORIES.length)
                    }
                    className="w-10 h-10 rounded-full border border-[#B74D63]/25 hover:bg-[#FAF0F2] flex items-center justify-center text-[#2D161D] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2D161D]">
                {activeMemory.captionBn}
              </h3>
              <p className="text-sm sm:text-base text-[#6D4C56] leading-relaxed">
                {activeMemory.storyBn}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
