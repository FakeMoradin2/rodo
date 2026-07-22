"use client";

type Heart = {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
};

// Valores fijos para evitar mismatch entre servidor y cliente
const HEARTS: Heart[] = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: (i * 41 + 7) % 100,
  size: 12 + ((i * 13) % 20),
  delay: (i * 0.7) % 8,
  duration: 6 + ((i * 0.5) % 8),
  opacity: 0.15 + (((i * 11) % 45) / 100),
}));

export default function FloatingHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {HEARTS.map((heart) => (
        <span
          key={heart.id}
          className="floating-heart absolute bottom-[-40px] text-rose-400"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}
