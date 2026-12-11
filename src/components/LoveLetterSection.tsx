import { useState } from 'react';
import { Heart, MailOpen } from 'lucide-react';
import { LOVE_LETTER_CONTENT } from '../data/birthdayContent';

export function LoveLetterSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="py-14 sm:py-20 border-t border-[#B74D63]/14">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#6D4C56]">
            <span>হৃদয়ের কথা</span>
            <span aria-hidden="true">·</span>
            <span className="font-display italic text-[#B74D63]">A Letter For Urmy</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#2D161D]">
            তোমার জন্য একটি ছোট্ট চিঠি
          </h2>
          <p className="text-base text-[#6D4C56]">
            তোমার বিশেষ দিনে আমার মনের না বলা কিছু কথা, শুধু তোমারই জন্য।
          </p>
        </div>

        {/* Interactive Envelope + Letter */}
        <div className="envelope-perspective">
          {!isOpen ? (
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="group w-full max-w-lg mx-auto block relative rounded-3xl bg-gradient-to-br from-[#FAF0F2] to-[#F4DEE4] border border-[#B74D63]/25 p-8 sm:p-12 text-center shadow-[0_20px_48px_-22px_rgba(150,56,77,0.22)] hover:-translate-y-1 transition-transform duration-300 cursor-pointer"
            >
              {/* Decorative Envelope Fold Lines */}
              <svg
                viewBox="0 0 400 220"
                className="w-full h-auto max-w-[340px] mx-auto drop-shadow-sm"
                aria-hidden="true"
              >
                {/* Envelope Back */}
                <rect
                  x="10"
                  y="14"
                  width="380"
                  height="192"
                  rx="16"
                  fill="#FFFBF9"
                  stroke="#D9A8B5"
                  strokeWidth="2"
                />
                {/* Bottom & Side Flaps */}
                <path
                  d="M16 198 L160 105 L240 105 L384 198"
                  fill="#FAF0F2"
                  stroke="#E3BDC7"
                  strokeWidth="1.5"
                />
                {/* Top Triangular Flap */}
                <path
                  d="M14 20 L200 128 L386 20"
                  fill="#F7E4EA"
                  stroke="#D9A8B5"
                  strokeWidth="1.8"
                />
                {/* Rose-Gold Wax Seal */}
                <circle cx="200" cy="124" r="24" fill="#B74D63" />
                <circle
                  cx="200"
                  cy="124"
                  r="19"
                  fill="none"
                  stroke="#FFFBF9"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <path
                  d="M200 133 l-1.2 -1.1 C194.2 127.8 191 124.9 191 121.4 c0 -2.6 2 -4.6 4.5 -4.6 c1.5 0 2.9 .7 3.8 1.8 c.9 -1.1 2.3 -1.8 3.8 -1.8 c2.5 0 4.5 2 4.5 4.6 c0 3.5 -3.2 6.4 -7.8 10.5 z"
                  fill="#FFFBF9"
                />
              </svg>

              <div className="mt-6 space-y-2">
                <p className="text-xl sm:text-2xl font-bold text-[#2D161D]">
                  {LOVE_LETTER_CONTENT.envelopeTitleBn}
                </p>
                <p className="text-xs sm:text-sm text-[#6D4C56]">
                  {LOVE_LETTER_CONTENT.envelopeSubtitleBn}
                </p>
                <span className="inline-flex items-center justify-center gap-2 mt-3 min-h-[44px] px-6 py-2.5 rounded-full bg-[#B74D63] group-hover:bg-[#96384D] text-white text-sm font-semibold transition-colors whitespace-nowrap">
                  <MailOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>খাম খোলো</span>
                </span>
              </div>
            </button>
          ) : (
            <article className="bg-white rounded-3xl border border-[#B74D63]/20 p-7 sm:p-12 shadow-[0_24px_56px_-22px_rgba(150,56,77,0.18)] space-y-6">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#B74D63]/14">
                <div className="flex items-center gap-2 text-sm font-medium text-[#B74D63]">
                  <Heart className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                  <span>{LOVE_LETTER_CONTENT.envelopeSubtitleBn}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="min-h-[40px] px-4 py-1.5 rounded-full bg-[#FAF0F2] hover:bg-[#F5E1E6] text-xs sm:text-sm font-medium text-[#2D161D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  খাম বন্ধ করো
                </button>
              </div>

              <div className="space-y-4 text-[#2D161D] text-base sm:text-[17px] leading-[1.85]">
                <p className="font-semibold text-lg sm:text-xl text-[#96384D]">
                  {LOVE_LETTER_CONTENT.salutationBn}
                </p>

                {LOVE_LETTER_CONTENT.paragraphsBn.map((para, idx) => (
                  <p key={idx} className="text-[#3C222A]">
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-4 border-t border-[#B74D63]/12 flex flex-col items-end text-right space-y-1">
                <p className="text-sm text-[#6D4C56]">
                  {LOVE_LETTER_CONTENT.closingBn}
                </p>
                <p className="text-lg sm:text-xl font-bold text-[#B74D63]">
                  {LOVE_LETTER_CONTENT.signatureBn}
                </p>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
