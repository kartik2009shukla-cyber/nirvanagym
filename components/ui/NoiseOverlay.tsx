export default function NoiseOverlay({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 noise-overlay pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}
