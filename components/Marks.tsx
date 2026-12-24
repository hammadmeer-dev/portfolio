export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 240" aria-hidden="true">
      <path fill="currentColor" d="M0 0H70L120 69L170 0H240V240H170L120 171L70 240H0Z" />
    </svg>
  );
}

/** The piece that the two cuts take out of the logo. */
export function Diamond({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 138" aria-hidden="true">
      <path fill="currentColor" d="M50 0L100 69L50 138L0 69Z" />
    </svg>
  );
}

/** A place where the travelling diamond can land. */
export function Dock({ color }: { color: "orange" | "lime" | "ink" }) {
  return (
    <span className="dock" data-dock data-color={color} aria-hidden="true">
      <Diamond />
    </span>
  );
}
