// Full robot visual — premium CSS illustration.
// Performance notes vs original:
//   - Orbital rings removed (3 continuously rotating divs → 0)
//   - All filter:blur() removed (expensive raster ops → 0)
//   - Glow via box-shadow only (GPU-composited)
//   - Float: 8 s instead of 4 s — half the frame budget
//   - All animations respect prefers-reduced-motion via globals.css

import { CircuitBoard } from "lucide-react";

export default function RobotVisual() {
  return (
    <div className="flex flex-col items-center gap-6 select-none">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400/80 text-xs font-medium tracking-wide">
        <CircuitBoard className="w-3 h-3" />
        Future Research Direction
      </div>

      {/* Robot container */}
      <div className="relative flex items-center justify-center" style={{ width: 270, height: 300 }}>

        {/* ── Robot body — slow float ── */}
        <div className="relative animate-drift" style={{ zIndex: 10 }}>

          {/* Antenna */}
          <div
            className="absolute flex flex-col items-center"
            style={{ top: -32, left: "50%", transform: "translateX(-50%)" }}
          >
            <div
              className="relative"
              style={{
                width: 20,
                height: 2,
                background: "linear-gradient(90deg, transparent, rgba(6,182,212,0.40), transparent)",
                marginBottom: 2,
              }}
            >
              <div
                className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full animate-pulse-slow"
                style={{ background: "#22d3ee", boxShadow: "0 0 8px rgba(6,182,212,0.9)" }}
              />
            </div>
            <div className="w-px h-4 bg-gradient-to-b from-cyan-400/50 to-transparent" />
          </div>

          {/* ── HEAD ── */}
          <div
            className="relative mx-auto rounded-2xl overflow-hidden"
            style={{
              width: 124,
              height: 100,
              background: "linear-gradient(155deg, #0d1b30 0%, #060e1e 100%)",
              border: "1px solid rgba(6,182,212,0.28)",
              boxShadow:
                "0 0 0 1px rgba(139,92,246,0.10), 0 10px 30px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
          >
            {/* Internal grid */}
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)",
                backgroundSize: "10px 10px",
              }}
            />
            {/* Top glow stripe */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/55 to-transparent" />
            {/* Corner precision brackets */}
            <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-cyan-400/45" />
            <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-cyan-400/45" />
            <div className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-violet-400/30" />
            <div className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-violet-400/30" />

            {/* Visor panel */}
            <div
              className="absolute rounded-lg overflow-hidden"
              style={{
                top: 22, left: 16, right: 16, height: 30,
                background: "linear-gradient(180deg, rgba(6,182,212,0.07) 0%, rgba(6,182,212,0.02) 100%)",
                border: "1px solid rgba(6,182,212,0.38)",
                boxShadow: "0 0 12px rgba(6,182,212,0.15), inset 0 0 8px rgba(6,182,212,0.06)",
              }}
            >
              {/* Scan line — translate-only, no layout change */}
              <div
                className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent animate-scan-line pointer-events-none"
                style={{ top: 0 }}
              />
              {/* Eyes */}
              <div
                className="absolute flex gap-5"
                style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
              >
                <div
                  className="rounded-sm animate-pulse-slow"
                  style={{
                    width: 18, height: 11,
                    background: "rgba(6,182,212,0.20)",
                    border: "1px solid rgba(6,182,212,0.70)",
                    boxShadow: "0 0 8px rgba(6,182,212,0.50)",
                  }}
                />
                <div
                  className="rounded-sm animate-pulse-slow"
                  style={{
                    width: 18, height: 11,
                    background: "rgba(6,182,212,0.20)",
                    border: "1px solid rgba(6,182,212,0.70)",
                    boxShadow: "0 0 8px rgba(6,182,212,0.50)",
                    animationDelay: "0.5s",
                  }}
                />
              </div>
            </div>

            {/* Status indicator row */}
            <div
              className="absolute flex items-center gap-1.5"
              style={{ bottom: 11, left: "50%", transform: "translateX(-50%)" }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full animate-pulse-slow"
                style={{ background: "#22d3ee", boxShadow: "0 0 5px rgba(6,182,212,0.85)" }}
              />
              <div
                className="rounded-full"
                style={{ width: 28, height: 2, background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.5), transparent)" }}
              />
              <div
                className="w-1.5 h-1.5 rounded-full animate-pulse-slow"
                style={{ background: "#a78bfa", boxShadow: "0 0 5px rgba(139,92,246,0.75)", animationDelay: "0.6s" }}
              />
            </div>

            {/* Bottom stripe */}
            <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-400/30 to-transparent" />
          </div>

          {/* ── NECK + SHOULDER PLATE ── */}
          <div
            className="relative mx-auto flex items-center justify-center"
            style={{ width: 148, height: 18 }}
          >
            <div
              className="absolute"
              style={{
                width: 22, height: 11, left: 2, top: 4, borderRadius: 3,
                background: "linear-gradient(90deg, rgba(6,182,212,0.06), rgba(6,182,212,0.14))",
                border: "1px solid rgba(6,182,212,0.18)",
              }}
            />
            <div
              style={{
                width: 30, height: 16,
                background: "linear-gradient(180deg, #1b2c48 0%, #0d1830 100%)",
                borderLeft: "1px solid rgba(6,182,212,0.20)",
                borderRight: "1px solid rgba(6,182,212,0.20)",
              }}
            />
            <div
              className="absolute"
              style={{
                width: 22, height: 11, right: 2, top: 4, borderRadius: 3,
                background: "linear-gradient(90deg, rgba(6,182,212,0.14), rgba(6,182,212,0.06))",
                border: "1px solid rgba(6,182,212,0.18)",
              }}
            />
          </div>

          {/* ── TORSO + ARMS ── */}
          <div className="flex items-start justify-center gap-1">

            {/* Left arm */}
            <div
              className="rounded-lg mt-1"
              style={{
                width: 20, height: 68,
                background: "linear-gradient(180deg, #0d1b30 0%, #070f1e 100%)",
                border: "1px solid rgba(6,182,212,0.13)",
              }}
            >
              <div className="w-full h-px mt-5 bg-gradient-to-r from-transparent via-cyan-500/15 to-transparent" />
              <div className="w-full h-px mt-3 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent" />
              <div className="w-full h-px mt-3 bg-gradient-to-r from-transparent via-violet-500/8 to-transparent" />
            </div>

            {/* Torso */}
            <div
              className="relative rounded-xl overflow-hidden"
              style={{
                width: 104, height: 76,
                background: "linear-gradient(160deg, #0d1b30 0%, #060c1c 100%)",
                border: "1px solid rgba(6,182,212,0.22)",
                boxShadow:
                  "0 0 0 1px rgba(139,92,246,0.07), 0 10px 28px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.03)",
              }}
            >
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/28 to-transparent" />
              <div className="absolute top-2.5 left-3 w-8 h-px bg-gradient-to-r from-cyan-500/22 to-transparent" />
              <div className="absolute top-2.5 right-3 w-8 h-px bg-gradient-to-l from-cyan-500/22 to-transparent" />

              {/* Neural core ring */}
              <div
                className="absolute rounded-full animate-pulse-slow"
                style={{
                  width: 34, height: 34,
                  top: "50%", left: "50%", transform: "translate(-50%, -50%)",
                  background: "radial-gradient(circle, rgba(6,182,212,0.35) 0%, rgba(139,92,246,0.15) 55%, transparent 100%)",
                  border: "1px solid rgba(6,182,212,0.45)",
                  boxShadow: "0 0 18px rgba(6,182,212,0.22)",
                }}
              />
              {/* Core centre dot */}
              <div
                className="absolute rounded-full"
                style={{
                  width: 9, height: 9,
                  top: "50%", left: "50%", transform: "translate(-50%, -50%)",
                  background: "radial-gradient(circle, #a5f3fc, #22d3ee)",
                  boxShadow: "0 0 10px rgba(6,182,212,0.95)",
                }}
              />

              {/* Rib accent lines */}
              <div className="absolute" style={{ width: 15, height: 1, top: "36%", left: 10,  background: "rgba(6,182,212,0.18)" }} />
              <div className="absolute" style={{ width: 15, height: 1, top: "56%", left: 10,  background: "rgba(6,182,212,0.12)" }} />
              <div className="absolute" style={{ width: 15, height: 1, top: "36%", right: 10, background: "rgba(6,182,212,0.18)" }} />
              <div className="absolute" style={{ width: 15, height: 1, top: "56%", right: 10, background: "rgba(6,182,212,0.12)" }} />

              {/* Bottom vent slots */}
              <div className="absolute bottom-2 left-4 right-4 flex gap-1">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex-1 h-px bg-cyan-500/10" />
                ))}
              </div>
            </div>

            {/* Right arm */}
            <div
              className="rounded-lg mt-1"
              style={{
                width: 20, height: 68,
                background: "linear-gradient(180deg, #0d1b30 0%, #070f1e 100%)",
                border: "1px solid rgba(6,182,212,0.13)",
              }}
            >
              <div className="w-full h-px mt-5 bg-gradient-to-r from-transparent via-cyan-500/15 to-transparent" />
              <div className="w-full h-px mt-3 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent" />
              <div className="w-full h-px mt-3 bg-gradient-to-r from-transparent via-violet-500/8 to-transparent" />
            </div>
          </div>

          {/* ── LOWER BODY ── */}
          <div
            className="relative mx-auto"
            style={{
              width: 84, height: 26,
              background: "linear-gradient(180deg, #0b1626 0%, #060c1a 100%)",
              border: "1px solid rgba(6,182,212,0.10)",
              borderTop: "none",
              borderRadius: "0 0 8px 8px",
            }}
          >
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2.5">
              <div style={{ width: 24, height: 14, background: "linear-gradient(180deg, #0d1b30, #070f1e)", border: "1px solid rgba(6,182,212,0.10)", borderRadius: "0 0 5px 5px" }} />
              <div style={{ width: 24, height: 14, background: "linear-gradient(180deg, #0d1b30, #070f1e)", border: "1px solid rgba(6,182,212,0.10)", borderRadius: "0 0 5px 5px" }} />
            </div>
          </div>

          {/* Ground shadow — radial gradient, no filter:blur */}
          <div
            className="mx-auto mt-1 rounded-full"
            style={{ width: 82, height: 6, background: "radial-gradient(ellipse, rgba(6,182,212,0.18) 0%, transparent 70%)" }}
          />
        </div>
      </div>

      {/* Caption */}
      <div className="text-center space-y-1.5">
        <p className="text-slate-300 text-sm font-medium">
          Software intelligence today.
          <span className="text-cyan-400"> Physical intelligence tomorrow.</span>
        </p>
        <p className="text-slate-500 text-xs leading-relaxed max-w-xs">
          Robotics is a long-term direction for extending AI agents into real-world
          assistants and automation systems.
        </p>
      </div>
    </div>
  );
}
