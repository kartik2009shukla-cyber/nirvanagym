"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/animations/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
  {
    quote:
      "NIRVANA didn't just change my physique — it rewired my entire mindset. The combination of power training and mindfulness is unlike anything else.",
    name: "ALEXANDRA K.",
    role: "Professional Athlete",
    initials: "AK",
  },
  {
    quote:
      "The trainers here operate at a different level. Every session is meticulously crafted. This isn't a gym — it's a performance laboratory.",
    name: "MARCUS J.",
    role: "CEO & Founder",
    initials: "MJ",
  },
  {
    quote:
      "I've trained at facilities worldwide. NIRVANA's ecosystem of strength, recovery, and community is truly the gold standard of premium fitness.",
    name: "SOPHIA R.",
    role: "Competitive CrossFit",
    initials: "SR",
  },
];

export default function CommunitySection() {
  return (
    <section
      id="community"
      className="bg-surface-container-lowest py-16 md:py-[120px] relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <SectionLabel color="secondary" className="justify-center mx-auto w-fit">
              VOICES OF THE TRIBE
            </SectionLabel>
            <SectionHeading
              highlight="COMMUNITY"
              highlightColor="secondary"
              className="mt-2"
            >
              OUR COMMUNITY
            </SectionHeading>
          </div>
        </ScrollReveal>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.name} delay={index * 0.15}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative bg-surface-container border border-white/10 rounded-lg p-8 h-full
                  hover:border-secondary/30 transition-colors duration-300 group"
              >
                {/* Quote mark */}
                <span className="text-[80px] leading-none font-headline text-secondary/20 absolute top-4 right-6 select-none">
                  &ldquo;
                </span>

                {/* Quote text */}
                <p className="font-body text-base text-on-surface-variant leading-relaxed mb-8 relative z-10">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                    <span className="font-headline text-lg text-secondary">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-headline text-[18px] tracking-[0.04em]">
                      {testimonial.name}
                    </p>
                    <p className="font-body text-xs text-on-surface-variant/60">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
