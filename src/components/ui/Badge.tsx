"use client";

import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "gold" | "navy" | "emerald";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  const variants = {
    default: "bg-navy/10 text-navy border-navy/20",
    gold: "bg-gold/10 text-gold-dark border-gold/30",
    navy: "bg-navy text-white border-navy",
    emerald: "bg-emerald/10 text-emerald-dark border-emerald/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-full border transition-all duration-300",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
