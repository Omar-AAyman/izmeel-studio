type StrikeDividerProps = {
  className?: string;
};

export function StrikeDivider({ className = "" }: StrikeDividerProps) {
  return <div className={`strike-divider ${className}`} aria-hidden="true" />;
}
