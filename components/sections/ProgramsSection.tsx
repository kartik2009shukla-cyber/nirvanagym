"use client";

import ScrollReveal from "@/components/animations/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import ProgramCard from "@/components/ui/ProgramCard";

const programs = [
  {
    icon: "exercise",
    title: "ELITE POWER",
    subtitle: "STRENGTH · HYPERTROPHY",
    description:
      "Forge raw, functional strength with our precision-engineered power programs. Periodized training meets luxury facilities.",
    features: [
      "Olympic lifting platforms",
      "1-on-1 strength coaching",
      "Progressive periodization",
      "Recovery integration",
    ],
    imageSrc: "/images/program-power.png",
    imageAlt: "High-intensity professional athlete in luxury gym",
  },
  {
    icon: "self_improvement",
    title: "FLOW STATE",
    subtitle: "YOGA · MOBILITY · MINDFULNESS",
    description:
      "Unlock deep flexibility and mental clarity. Our Flow State program merges ancient practice with modern sport science.",
    features: [
      "Hot yoga sanctuary",
      "Guided meditation sessions",
      "Mobility assessment",
      "Breathwork training",
    ],
    imageSrc: "/images/program-yoga.png",
    imageAlt: "Serene meditation space with soft natural light",
  },
  {
    icon: "directions_run",
    title: "APEX ENDURANCE",
    subtitle: "CARDIO · HIIT · METABOLIC",
    description:
      "Push your cardiovascular limits with elite endurance protocols. Science-backed intensity for maximum metabolic output.",
    features: [
      "VO2 max testing",
      "Heart rate zone training",
      "Altitude simulation",
      "Performance analytics",
    ],
    imageSrc: "/images/program-endurance.png",
    imageAlt: "Intense cardio training with dramatic lighting",
  },
];

export default function ProgramsSection() {
  return (
    <section
      id="programs"
      className="bg-surface-container-lowest py-16 md:py-[120px] relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <SectionLabel color="primary">CURATED DISCIPLINES</SectionLabel>
              <SectionHeading>THE TRIAD OF POWER</SectionHeading>
            </div>
            <p className="font-body text-base text-on-surface-variant max-w-sm">
              Specialized tracks designed for the elite athlete seeking total
              transformation.
            </p>
          </div>
        </ScrollReveal>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <ProgramCard key={program.title} {...program} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
