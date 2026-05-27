"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/animations/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import NoiseOverlay from "@/components/ui/NoiseOverlay";

const facilities = [
  {
    icon: "fitness_center",
    title: "PERFORMANCE FLOOR",
    description:
      "60,000 sq ft of world-class training space with custom-forged equipment from Eleiko, Rogue, and our own exclusive line.",
  },
  {
    icon: "pool",
    title: "HYDROTHERAPY SUITE",
    description:
      "25m infinity lap pool, contrast therapy pools, and sensory-deprivation float tanks for total recovery.",
  },
  {
    icon: "spa",
    title: "RECOVERY SANCTUM",
    description:
      "Infrared saunas, cryotherapy chambers, hyperbaric oxygen pods, and dedicated sports massage studios.",
  },
  {
    icon: "local_cafe",
    title: "FUEL BAR & LOUNGE",
    description:
      "Chef-curated macro-balanced meals, organic cold-pressed juices, and a private members' lounge.",
  },
];

export default function FacilitiesSection() {
  return (
    <section
      id="facilities"
      className="py-16 md:py-[120px] relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <SectionLabel
              color="primary"
              className="justify-center mx-auto w-fit"
            >
              THE ECOSYSTEM
            </SectionLabel>
            <SectionHeading
              highlight="FACILITIES"
              highlightColor="primary"
              className="mt-2"
            >
              WORLD-CLASS FACILITIES
            </SectionHeading>
            <p className="font-body text-base text-on-surface-variant max-w-xl mx-auto mt-4">
              Every detail engineered for peak human performance — from the
              equipment you touch to the air you breathe.
            </p>
          </div>
        </ScrollReveal>

        {/* Featured Image */}
        <ScrollReveal>
          <div className="relative rounded-xl overflow-hidden mb-12 h-[300px] md:h-[450px] group">
            <Image
              src="/images/facilities-interior.png"
              alt="Ultra-luxury fitness facility interior with premium equipment and dramatic lighting"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 1280px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
            <NoiseOverlay />

            {/* Overlay text */}
            <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 z-10">
              <p className="font-headline text-[28px] md:text-[40px] leading-[1] text-glow-primary">
                WHERE LEGENDS TRAIN
              </p>
              <p className="font-body text-sm text-on-surface-variant mt-2">
                Designed by architects, perfected by athletes
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Facility Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((facility, index) => (
            <ScrollReveal key={facility.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative bg-surface-container border border-white/10 rounded-lg p-6
                  hover:border-primary/30 transition-colors duration-300 group h-full"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <span className="material-symbols-outlined text-primary text-2xl">
                    {facility.icon}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-headline text-[20px] tracking-[0.04em] mb-2">
                  {facility.title}
                </h3>

                {/* Description */}
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  {facility.description}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
