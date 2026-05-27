interface SectionLabelProps {
  children: React.ReactNode;
  color?: "primary" | "secondary";
  className?: string;
}

export default function SectionLabel({
  children,
  color = "primary",
  className = "",
}: SectionLabelProps) {
  const colorMap = {
    primary: "text-primary border-primary",
    secondary: "text-secondary border-secondary",
  };

  return (
    <span
      className={`
        font-body text-xs font-semibold tracking-[0.3em] uppercase
        block mb-4 border-l-2 pl-4
        ${colorMap[color]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
