"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import ParallaxImage from "@/components/animations/ParallaxImage";

const letterVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.5 + i * 0.04,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
};

export default function HeroSection() {
  const title = "ASCEND YOUR LIMITS";
  const letters = title.split("");

  return (
    <section
      id="hero"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Background */}
      <ParallaxImage
        src="/images/hero-bg.png"
        alt="Dark, elite fitness sanctuary with heavy iron weights and dramatic lighting"
        speed={0.2}
        className="absolute inset-0"
      />

      {/* Ambient gradient orbs */}
      <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-[20%] right-[15%] w-[350px] h-[350px] bg-secondary/5 rounded-full blur-[100px] animate-pulse-glow pointer-events-none" style={{ animationDelay: "2s" }} />

      {/* Content */}
      <div className="relative z-20 text-center max-w-[1280px] px-6">
        {/* Animated Title */}
        <h1 className="font-headline text-[60px] md:text-[120px] leading-[1] tracking-tight mb-4">
          {letters.map((letter, i) => (
            <motion.span
              key={`${letter}-${i}`}
              custom={i}
              variants={letterVariants}
              initial="hidden"
              animate="visible"
              className="inline-block"
              style={{ whiteSpace: letter === " " ? "pre" : "normal" }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="font-body text-lg text-on-surface-variant max-w-xl mx-auto mb-10 opacity-80"
        >
          The apex of high-end performance. Elevate your physical and mental
          state in our ultra-luxury ecosystem.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button variant="primary" size="lg">
            JOIN THE TRIBE
          </Button>
          <Button variant="ghost" size="lg">
            EXPLORE
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="font-body text-[10px] tracking-[0.3em] text-on-surface-variant/50 uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <span className="material-symbols-outlined text-primary text-3xl">
            keyboard_double_arrow_down
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
