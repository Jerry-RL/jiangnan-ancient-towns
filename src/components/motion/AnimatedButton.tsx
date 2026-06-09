"use client";

import Link from "next/link";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type AnimatedButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  style?: React.CSSProperties;
};

export const AnimatedButton = ({
  href,
  children,
  variant = "primary",
  className = "",
  style,
}: AnimatedButtonProps) => {
  const reduced = useReducedMotion();
  const base =
    "inline-block rounded-sm px-8 py-3 font-serif text-sm tracking-[0.3em]";
  const variantClass =
    variant === "primary"
      ? "text-white"
      : "border border-white/60 text-white hover:bg-white/10";
  const interactive = reduced ? "" : "btn-interactive";

  return (
    <Link
      href={href}
      className={`${base} ${variantClass} ${interactive} ${className}`}
      style={style}
    >
      {children}
    </Link>
  );
};
