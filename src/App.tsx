import { useEffect, useState } from 'react';
import { BirthdayCakeSection } from './components/BirthdayCakeSection';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { FloatingPetals } from './components/FloatingPetals';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { MemoryGallery } from './components/MemoryGallery';
import { SurpriseCurtain } from './components/SurpriseCurtain';
import { TopNav } from './components/TopNav';
import { SITE_CONFIG } from './data/birthdayContent';
import { romanticAudio } from './utils/audioPlayer';

export default function App() {
  const [curtainOpen, setCurtainOpen] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);

  useEffect(() => {
    romanticAudio.configure(SITE_CONFIG.customAudioUrl);
    return () => {
      romanticAudio.stop();
    };
  }, []);

  const triggerConfetti = () => {
    setConfettiBurstKey((prev) => prev + 1);
  };

  const handleUnlockSurprise = () => {
    setCurtainOpen(false);
    const started = romanticAudio.start();
    setIsMusicPlaying(started);
    triggerConfetti();
  };

  const handleToggleMusic = () => {
    const nextState = romanticAudio.toggle();
    setIsMusicPlaying(nextState);
  };

  return (
    <div className="min-h-screen flex flex-col relative text-[#2D161D]">
      <FloatingPetals />
      <ConfettiCanvas burstKey={confettiBurstKey} />

      <SurpriseCurtain isOpen={curtainOpen} onUnlock={handleUnlockSurprise} />

      <TopNav
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
      />

      <main className="flex-1 relative z-20">
        <HeroSection />
        <JourneySection />
        <MemoryGallery />
        <BirthdayCakeSection onCelebrateBurst={triggerConfetti} />
        <LoveLetterSection />
      </main>

      <footer className="relative z-20 border-t border-[#B74D63]/14 py-8 px-4 sm:px-6 text-center bg-white/70">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#6D4C56]">
          <p>
            শুভ {SITE_CONFIG.turningAgeBn}তম জন্মদিন, {SITE_CONFIG.recipientNameBn} · {SITE_CONFIG.birthdayDisplayBn}
          </p>
          <p className="font-display italic text-[#B74D63]">
            Together since {SITE_CONFIG.relationshipStartDisplayEn}
          </p>
        </div>
      </footer>
    </div>
  );
}
