"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import NoiseOverlay from "./NoiseOverlay";

interface ProgramCardProps {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  imageSrc: string;
  imageAlt: string;
  index?: number;
}

export default function ProgramCard({
  icon,
  title,
  subtitle,
  description,
  features,
  imageSrc,
  imageAlt,
  index = 0,
}: ProgramCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative bg-surface-container h-[500px] border border-white/10 rounded-md overflow-hidden transition-all duration-300 hover:border-primary/50"
    >
      <NoiseOverlay />

      {/* Background Image */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        className="absolute inset-0 object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
        sizes="(max-width: 768px) 100vw, 33vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-8">
        {/* Icon */}
        <span className="material-symbols-outlined text-primary text-4xl mb-4 group-hover:text-glow-violet transition-all duration-300">
          {icon}
        </span>

        {/* Subtitle */}
        <p className="font-body text-xs font-semibold tracking-[0.15em] text-primary mb-2 uppercase">
          {subtitle}
        </p>

        {/* Title */}
        <h3 className="font-headline text-[28px] leading-[28px] tracking-[0.04em] mb-3">
          {title}
        </h3>

        {/* Description */}
        <p className="font-body text-sm text-on-surface-variant mb-4 leading-relaxed">
          {description}
        </p>

        {/* Features */}
        <ul className="space-y-2 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40 transition-all duration-500 overflow-hidden">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-sm text-on-surface-variant"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
