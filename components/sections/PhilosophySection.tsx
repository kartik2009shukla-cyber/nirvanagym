"use client";

import Image from "next/image";
import ScrollReveal from "@/components/animations/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import NoiseOverlay from "@/components/ui/NoiseOverlay";

export default function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="max-w-[1280px] mx-auto py-16 md:py-[120px] px-6"
    >
      <ScrollReveal>
        <div className="grid md:grid-cols-2 items-center gap-0 border border-white/10 rounded-xl overflow-hidden bg-surface-container-low relative">
          <NoiseOverlay />

          {/* Image side */}
          <div className="h-[350px] md:h-[600px] relative overflow-hidden group">
            <Image
              src="/images/philosophy.png"
              alt="Serene and luxurious meditation space with minimal architectural lines"
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface-container-low/50" />
          </div>

          {/* Content side */}
          <div className="p-8 md:p-12 relative z-10">
            <SectionLabel color="secondary">THE DOCTRINE</SectionLabel>

            <SectionHeading
              highlight="SERENITY"
              highlightColor="secondary"
              className="mb-6"
            >
              STRENGTH IN SERENITY
            </SectionHeading>

            <p className="font-body text-lg text-on-surface-variant mb-8 leading-relaxed">
              True power is quiet. At NIRVANA, we bridge the gap between
              explosive intensity and profound recovery. Our philosophy dictates
              that peak performance is only sustainable when grounded in mindful
              focus.
            </p>

            <div className="flex gap-4 items-center group cursor-pointer">
              <div className="w-12 h-[1px] bg-secondary group-hover:w-20 transition-all duration-300" />
              <span className="font-headline text-[20px] tracking-[0.05em] text-on-surface group-hover:text-secondary transition-colors duration-300">
                OUR STORY
              </span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
