"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

interface ParallaxImageProps {
  src: string;
  alt: string;
  speed?: number;
  className?: string;
  overlay?: boolean;
  grayscale?: boolean;
}

export default function ParallaxImage({
  src,
  alt,
  speed = 0.3,
  className = "",
  overlay = true,
  grayscale = true,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}px`, `${speed * 100}px`]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-[-100px]">
        <Image
          src={src}
          alt={alt}
          fill
          className={`object-cover ${grayscale ? "grayscale brightness-50" : ""}`}
          sizes="100vw"
          priority
        />
      </motion.div>
      {overlay && (
        <div className="absolute inset-0 bg-surface-container-lowest/70 z-[1]" />
      )}
    </div>
  );
}
