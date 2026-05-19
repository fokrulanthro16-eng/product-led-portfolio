interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: "cyan" | "violet" | "pink" | "none";
  padding?: string;
}

export default function GlowCard({
  children,
  className = "",
  glow = "cyan",
  padding = "p-6",
}: GlowCardProps) {
  const glowMap = {
    cyan: "hover:border-cyan-500/30 hover:shadow-[0_0_40px_rgba(6,182,212,0.08)] border-white/8",
    violet: "hover:border-violet-500/30 hover:shadow-[0_0_40px_rgba(139,92,246,0.08)] border-white/8",
    pink: "hover:border-pink-500/30 hover:shadow-[0_0_40px_rgba(236,72,153,0.08)] border-white/8",
    none: "border-white/8",
  };

  return (
    <div
      className={`rounded-2xl border bg-slate-900/50 backdrop-blur-sm transition-all duration-300 ${glowMap[glow]} ${padding} ${className}`}
    >
      {children}
    </div>
  );
}
