"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/animations/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const plans = [
  {
    tier: "FOUNDATION",
    price: "199",
    period: "/month",
    description: "Begin your ascent with unrestricted floor access.",
    features: [
      "Full performance floor access",
      "Locker & amenities",
      "Fuel Bar — 10% off",
      "NIRVANA app access",
      "2 guest passes / month",
    ],
    highlighted: false,
    cta: "SELECT PLAN",
  },
  {
    tier: "APEX",
    price: "399",
    period: "/month",
    description: "The complete NIRVANA experience. Our most popular tier.",
    badge: "MOST POPULAR",
    features: [
      "Everything in Foundation",
      "Unlimited group classes",
      "Recovery Sanctum access",
      "Monthly body composition scan",
      "4 PT sessions / month",
      "Priority class booking",
      "Fuel Bar — 25% off",
    ],
    highlighted: true,
    cta: "JOIN APEX",
  },
  {
    tier: "TRANSCEND",
    price: "799",
    period: "/month",
    description: "The ultimate tier. Concierge-level performance.",
    features: [
      "Everything in Apex",
      "Unlimited 1-on-1 coaching",
      "Hydrotherapy Suite access",
      "Quarterly performance review",
      "Custom nutrition plan",
      "VIP lounge & events",
      "Complimentary Fuel Bar",
      "Bring a guest anytime",
    ],
    highlighted: false,
    cta: "GO TRANSCEND",
  },
];

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="bg-surface-container-lowest py-16 md:py-[120px] relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <SectionLabel
              color="primary"
              className="justify-center mx-auto w-fit"
            >
              INVESTMENT IN YOURSELF
            </SectionLabel>
            <SectionHeading className="mt-2">MEMBERSHIP TIERS</SectionHeading>
            <p className="font-body text-base text-on-surface-variant max-w-lg mx-auto mt-4">
              Choose the tier that matches your ambition. All memberships include
              our foundational experience.
            </p>
          </div>
        </ScrollReveal>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan, index) => (
            <ScrollReveal key={plan.tier} delay={index * 0.12}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`
                  relative rounded-xl p-8 md:p-10 h-full flex flex-col overflow-hidden
                  border transition-colors duration-300
                  ${
                    plan.highlighted
                      ? "bg-surface-container-high border-primary/40 shadow-[0_0_40px_-10px_rgba(208,188,255,0.15)] shimmer-sweep"
                      : "bg-surface-container border-white/10 hover:border-white/20"
                  }
                `}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-primary text-on-primary font-body text-[10px] font-bold tracking-[0.15em] px-4 py-1.5 rounded-bl-lg">
                      {plan.badge}
                    </div>
                  </div>
                )}

                {/* Tier name */}
                <p className="font-body text-xs font-semibold tracking-[0.25em] text-on-surface-variant uppercase mb-2">
                  {plan.tier}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="font-headline text-[56px] md:text-[64px] leading-[1] text-on-surface">
                    ${plan.price}
                  </span>
                  <span className="font-body text-sm text-on-surface-variant">
                    {plan.period}
                  </span>
                </div>

                {/* Description */}
                <p className="font-body text-sm text-on-surface-variant mb-8 leading-relaxed">
                  {plan.description}
                </p>

                {/* Divider */}
                <div className="w-full h-[1px] bg-white/10 mb-6" />

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-on-surface-variant"
                    >
                      <span className="material-symbols-outlined text-primary text-lg mt-0.5 flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check_circle
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  variant={plan.highlighted ? "primary" : "ghost"}
                  size="lg"
                  className="w-full justify-center"
                >
                  {plan.cta}
                </Button>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
