interface BadgeProps {
  label: string;
}

export function Badge({ label }: BadgeProps) {
  return (
    <span
      className="inline-flex items-center justify-center py-0.5 px-1.5 rounded-badge bg-brand select-none type-badge"
      aria-label={label}
    >
      {label}
    </span>
  );
}
