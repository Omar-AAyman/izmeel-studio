import type { CSSProperties, ReactNode } from "react";

type CutFrameProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "article" | "figure";
};

export function CutFrame({
  children,
  className = "",
  style,
  as: Tag = "div",
}: CutFrameProps) {
  return (
    <Tag
      className={`cut-frame relative overflow-hidden ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}
