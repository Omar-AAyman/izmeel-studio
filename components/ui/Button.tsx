import Link from "next/link";
import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";

type Variant = "primary" | "secondary" | "primary-light";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  magnetic?: boolean;
  "data-cursor"?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClass: Record<Variant, string> = {
  primary: "bg-edge-teal text-obsidian hover:brightness-110",
  secondary:
    "bg-transparent text-marble shadow-[inset_0_0_0_1px_var(--stone)] hover:shadow-[inset_0_0_0_1px_var(--edge-teal)]",
  "primary-light": "bg-chisel-teal text-obsidian hover:brightness-110",
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    className = "",
    magnetic = false,
  } = props;

  const cursor = props["data-cursor"];
  const wrap = ["btn-wrap inline-flex", magnetic ? "js-magnetic" : ""]
    .filter(Boolean)
    .join(" ");

  const innerClass = [
    "cut-btn inline-flex h-12 items-center justify-center px-6",
    "font-[family-name:var(--font-body)] text-base font-semibold no-underline",
    "transition-[filter,box-shadow,transform] duration-150 ease-out",
    "active:scale-[0.98]",
    variantClass[variant],
    className,
  ].join(" ");

  if ("href" in props && props.href) {
    return (
      <Link
        href={props.href}
        className={`${wrap} no-underline`}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        data-cursor={cursor}
      >
        <span className={innerClass}>{children}</span>
      </Link>
    );
  }

  const {
    children: _c,
    variant: _v,
    className: _cl,
    magnetic: _m,
    href: _h,
    type = "button",
    "data-cursor": _dc,
    ...rest
  } = props as ButtonAsButton;
  void _c;
  void _v;
  void _cl;
  void _m;
  void _h;
  void _dc;

  return (
    <span className={wrap}>
      <button
        type={type}
        data-cursor={cursor}
        {...rest}
        className={`appearance-none border-0 p-0 disabled:opacity-60 ${innerClass}`}
      >
        {children}
      </button>
    </span>
  );
}
