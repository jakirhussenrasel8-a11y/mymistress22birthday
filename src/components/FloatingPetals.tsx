const PETALS = [
  { left: '6%', duration: '15s', delay: '0s', size: 12, kind: 'heart' as const },
  { left: '19%', duration: '18s', delay: '3s', size: 10, kind: 'petal' as const },
  { left: '34%', duration: '16s', delay: '6s', size: 13, kind: 'petal' as const },
  { left: '52%', duration: '20s', delay: '1.5s', size: 11, kind: 'heart' as const },
  { left: '68%', duration: '17s', delay: '4.5s', size: 12, kind: 'petal' as const },
  { left: '84%', duration: '19s', delay: '2s', size: 10, kind: 'heart' as const },
  { left: '93%', duration: '14s', delay: '7s', size: 11, kind: 'petal' as const },
];

export function FloatingPetals() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden pointer-events-none z-10"
    >
      {PETALS.map((item, idx) => (
        <span
          key={idx}
          className="animate-petal absolute -top-10 text-[#B74D63]/25 select-none"
          style={{
            left: item.left,
            animationDuration: item.duration,
            animationDelay: item.delay,
          }}
        >
          {item.kind === 'heart' ? (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8 7 6 11.5 6 15a6 6 0 0 0 12 0c0-3.5-2-8-6-13z" />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}
