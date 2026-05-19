"use client";

import Link from "next/link";

interface PrimaryButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  className?: string;
  disabled?: boolean;
}

export default function PrimaryButton({
  href,
  onClick,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
  disabled = false,
}: PrimaryButtonProps) {
  const sizeMap = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variantMap = {
    primary:
      "bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 font-semibold hover:from-cyan-400 hover:to-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]",
    secondary:
      "bg-slate-800 text-white border border-white/10 hover:bg-slate-700 hover:border-white/20",
    ghost:
      "text-slate-300 hover:text-white hover:bg-white/5",
    outline:
      "border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/60",
  };

  const base = `inline-flex items-center gap-2 rounded-xl font-medium transition-all duration-200 cursor-pointer ${sizeMap[size]} ${variantMap[variant]} ${disabled ? "opacity-50 pointer-events-none" : ""} ${className}`;

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={base}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={base}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} disabled={disabled} className={base}>
      {children}
    </button>
  );
}
