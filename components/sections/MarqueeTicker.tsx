"use client";

const phrases = [
  "STRENGTH",
  "◆",
  "SERENITY",
  "◆",
  "PERFORMANCE",
  "◆",
  "DISCIPLINE",
  "◆",
  "POWER",
  "◆",
  "RESILIENCE",
  "◆",
  "EXCELLENCE",
  "◆",
  "NIRVANA",
  "◆",
];

export default function MarqueeTicker() {
  // Duplicate phrases for seamless loop
  const tickerContent = [...phrases, ...phrases, ...phrases, ...phrases];

  return (
    <div className="relative overflow-hidden py-6 md:py-8 border-y border-white/5 bg-surface-container-lowest">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-surface-container-lowest to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-surface-container-lowest to-transparent z-10" />

      <div className="animate-marquee flex whitespace-nowrap">
        {tickerContent.map((phrase, i) => (
          <span
            key={`${phrase}-${i}`}
            className={`font-headline text-[28px] md:text-[40px] tracking-[0.08em] mx-4 md:mx-6 ${
              phrase === "◆"
                ? "text-primary/30 text-[14px] md:text-[20px]"
                : "text-on-surface/10"
            }`}
          >
            {phrase}
          </span>
        ))}
      </div>
    </div>
  );
}
