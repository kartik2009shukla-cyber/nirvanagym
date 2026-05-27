"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";
import NoiseOverlay from "@/components/ui/NoiseOverlay";

export default function CTASection() {
  return (
    <section className="py-16 md:py-[120px] relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="relative rounded-xl overflow-hidden bg-surface-container border border-white/10 py-20 md:py-28 px-8 text-center">
          {/* Background image */}
          <Image
            src="/images/facilities-bg.png"
            alt=""
            fill
            className="object-cover opacity-20"
            sizes="1280px"
            aria-hidden="true"
          />
          <NoiseOverlay />

          {/* Ambient gradient blobs */}
          <div className="absolute top-[-50%] left-[-20%] w-[60%] h-[200%] bg-primary/5 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
          <div className="absolute bottom-[-50%] right-[-20%] w-[60%] h-[200%] bg-secondary/5 rounded-full blur-3xl pointer-events-none animate-pulse-glow" style={{ animationDelay: "2s" }} />

          {/* Top accent line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />
          {/* Bottom accent line */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-secondary to-transparent" />

          {/* Content */}
          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-body text-xs font-semibold tracking-[0.3em] text-primary uppercase mb-6"
            >
              YOUR TRANSFORMATION STARTS NOW
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-headline text-[44px] md:text-[80px] leading-[1] tracking-tight mb-6 text-glow-primary"
            >
              READY TO ASCEND?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-body text-lg text-on-surface-variant max-w-lg mx-auto mb-10"
            >
              Join an elite community that refuses to settle. Experience the
              pinnacle of performance, recovery, and prestige.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, type: "spring" }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button variant="primary" size="lg">
                JOIN THE TRIBE
              </Button>
              <Button variant="ghost" size="lg">
                BOOK A TOUR
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
