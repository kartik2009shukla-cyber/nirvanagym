interface SectionHeadingProps {
  children: React.ReactNode;
  highlight?: string;
  highlightColor?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
}

export default function SectionHeading({
  children,
  highlight,
  highlightColor = "secondary",
  size = "lg",
  className = "",
}: SectionHeadingProps) {
  const sizeMap = {
    md: "text-[32px] leading-[32px] tracking-[0.04em]",
    lg: "text-[36px] md:text-[48px] leading-[1] tracking-[0.04em]",
  };

  const highlightColorMap = {
    primary: "text-primary",
    secondary: "text-secondary",
  };

  if (highlight && typeof children === "string") {
    const parts = children.split(highlight);
    return (
      <h2
        className={`font-headline ${sizeMap[size]} ${className}`}
      >
        {parts[0]}
        <span className={highlightColorMap[highlightColor]}>{highlight}</span>
        {parts[1] || ""}
      </h2>
    );
  }

  return (
    <h2 className={`font-headline ${sizeMap[size]} ${className}`}>
      {children}
    </h2>
  );
}
