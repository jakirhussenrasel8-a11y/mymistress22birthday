import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { resolveImageCandidates } from '../utils/googleDriveMedia';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}: ResilientImageProps) {
  const candidates = resolveImageCandidates(src);
  const [candidateIndex, setCandidateIndex] = useState(0);

  useEffect(() => {
    setCandidateIndex(0);
  }, [src]);

  const activeSrc = candidates[candidateIndex];

  if (!activeSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF0F2] via-[#F7E4E8] to-[#F3E9E2] p-6 text-center ${className}`}
      >
        <Heart className="h-8 w-8 text-[#B74D63]/70 mb-2" strokeWidth={1.5} />
        <p className="text-sm font-medium text-[#6D4C56] max-w-[22ch]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setCandidateIndex((prev) => prev + 1)}
      className={className}
    />
  );
}
