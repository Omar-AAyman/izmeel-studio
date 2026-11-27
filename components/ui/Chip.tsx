type ChipProps = {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  as?: "button" | "span";
  className?: string;
};

export function Chip({
  children,
  active = false,
  onClick,
  as = "button",
  className = "",
}: ChipProps) {
  const classes = [
    "cut-btn inline-flex h-10 items-center px-4 text-sm font-medium transition-colors",
    active
      ? "bg-edge-teal text-obsidian"
      : "bg-transparent text-stone shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--stone)_40%,transparent)] hover:text-marble",
    className,
  ].join(" ");

  if (as === "span") {
    return <span className={classes}>{children}</span>;
  }

  return (
    <button type="button" className={classes} onClick={onClick} aria-pressed={active}>
      {children}
    </button>
  );
}
