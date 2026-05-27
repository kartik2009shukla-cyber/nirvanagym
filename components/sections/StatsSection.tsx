"use client";

import ScrollReveal from "@/components/animations/ScrollReveal";
import AnimatedCounter from "@/components/animations/AnimatedCounter";

const stats = [
  { value: 500, suffix: "+", label: "ELITE MEMBERS" },
  { value: 25, suffix: "", label: "MASTER TRAINERS" },
  { value: 12, suffix: "", label: "PROGRAMS" },
  { value: 8, suffix: "", label: "YEARS OF EXCELLENCE" },
];

export default function StatsSection() {
  return (
    <section
      id="stats"
      className="py-16 md:py-[120px] relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <ScrollReveal>
          <div className="glass border border-white/10 rounded-xl p-8 md:p-16 relative overflow-hidden">
            {/* Gradient accent */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center"
                >
                  <ScrollReveal delay={index * 0.1}>
                    <div className="font-headline text-[48px] md:text-[64px] leading-[1] text-primary text-glow-primary mb-2">
                      <AnimatedCounter
                        target={stat.value}
                        suffix={stat.suffix}
                        duration={2 + index * 0.3}
                      />
                    </div>
                    <p className="font-body text-xs font-semibold tracking-[0.2em] text-on-surface-variant uppercase">
                      {stat.label}
                    </p>
                  </ScrollReveal>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
