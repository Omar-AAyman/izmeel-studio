type ConceptBadgeProps = {
  label: string;
  className?: string;
};

export function ConceptBadge({ label, className = "" }: ConceptBadgeProps) {
  return (
    <span
      className={`label inline-block bg-obsidian px-2 py-1 text-edge-teal ${className}`}
    >
      {label}
    </span>
  );
}
