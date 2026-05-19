// Full rocket illustration — premium CSS visual.
// Performance notes vs original:
//   - Star field removed (4 animated dots → 0)
//   - All filter:blur() removed on exhaust plumes (expensive raster → 0)
//   - Exhaust rendered as plain gradient shapes — same look, zero GPU blur cost
//   - Float: 8 s instead of 3.6 s — half the frame budget
//   - All animations respect prefers-reduced-motion via globals.css

export default function RocketLaunch() {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">

      {/* Rocket visual */}
      <div
        className="relative flex-shrink-0 flex flex-col items-center justify-end"
        style={{ width: 80, height: 170 }}
      >
        {/* Rocket — slow float */}
        <div
          className="relative flex flex-col items-center animate-drift"
          style={{ marginBottom: 20 }}
        >

          {/* ── NOSE CONE ── */}
          <div
            style={{
              width: 0, height: 0,
              borderLeft: "12px solid transparent",
              borderRight: "12px solid transparent",
              borderBottom: "34px solid #94a3b8",
            }}
          />
          {/* Nose cap */}
          <div
            style={{
              width: 24, height: 5, marginTop: -1,
              background: "linear-gradient(180deg, #cbd5e1 0%, #94a3b8 100%)",
            }}
          />

          {/* ── BODY ── */}
          <div
            className="relative overflow-hidden"
            style={{
              width: 24, height: 56,
              background:
                "linear-gradient(90deg, #1e2d44 0%, #2d4060 18%, #3d526e 50%, #2d4060 82%, #1e2d44 100%)",
              borderLeft:  "1px solid rgba(148,163,184,0.20)",
              borderRight: "1px solid rgba(148,163,184,0.20)",
            }}
          >
            {/* Metallic centre highlight */}
            <div
              className="absolute top-0 bottom-0"
              style={{
                left: "50%", transform: "translateX(-50%)", width: 4,
                background: "linear-gradient(180deg, rgba(203,213,225,0.06) 0%, rgba(203,213,225,0.03) 60%, transparent 100%)",
              }}
            />
            {/* Porthole window */}
            <div
              className="absolute rounded-full animate-pulse-slow"
              style={{
                width: 10, height: 10, top: 13,
                left: "50%", transform: "translateX(-50%)",
                background: "radial-gradient(circle, rgba(6,182,212,0.65) 0%, rgba(6,182,212,0.12) 70%)",
                border: "1px solid rgba(6,182,212,0.65)",
                boxShadow: "0 0 7px rgba(6,182,212,0.55)",
              }}
            />
            {/* Brand stripe */}
            <div
              className="absolute inset-x-0"
              style={{
                height: 3, bottom: 17,
                background: "linear-gradient(90deg, rgba(6,182,212,0.22), rgba(6,182,212,0.65), rgba(6,182,212,0.22))",
              }}
            />
            {/* Lower stage separator */}
            <div
              className="absolute inset-x-0 bottom-0"
              style={{
                height: 15,
                background: "linear-gradient(180deg, #243448 0%, #1a2636 100%)",
                borderTop: "1px solid rgba(6,182,212,0.22)",
              }}
            />
          </div>

          {/* ── ENGINE BELL ── */}
          <div
            style={{
              width: 20, height: 14,
              background: "linear-gradient(180deg, #2d3f55 0%, #1a2636 100%)",
              border: "1px solid rgba(148,163,184,0.14)",
              borderTop: "none",
              clipPath: "polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)",
            }}
          />

          {/* ── FINS ── */}
          <div className="absolute" style={{ bottom: 13, left: -10 }}>
            <div style={{ width: 12, height: 24, background: "linear-gradient(135deg, #1e2d44 0%, #3d526e 60%, #2d4060 100%)", clipPath: "polygon(100% 0%, 100% 100%, 0% 100%)", border: "1px solid rgba(148,163,184,0.13)" }} />
          </div>
          <div className="absolute" style={{ bottom: 13, right: -10 }}>
            <div style={{ width: 12, height: 24, background: "linear-gradient(225deg, #1e2d44 0%, #3d526e 60%, #2d4060 100%)", clipPath: "polygon(0% 0%, 0% 100%, 100% 100%)", border: "1px solid rgba(148,163,184,0.13)" }} />
          </div>

          {/* ── EXHAUST PLUME — gradient shapes only, no filter:blur ── */}
          <div className="relative flex flex-col items-center">
            {/* Engine nozzle rim */}
            <div
              style={{
                width: 16, height: 5,
                background: "linear-gradient(180deg, #1a2636 0%, #0f1b28 100%)",
                border: "1px solid rgba(6,182,212,0.22)",
                borderRadius: "0 0 40% 40%",
              }}
            />
            {/* Core flame — hot white → cyan */}
            <div
              className="animate-pulse-slow"
              style={{
                width: 5, height: 18, marginTop: 1,
                background: "linear-gradient(180deg, #f0f9ff 0%, #67e8f9 35%, rgba(6,182,212,0.55) 75%, transparent 100%)",
                borderRadius: "50%",
              }}
            />
            {/* Mid flame — cyan halo (no filter:blur, just wider gradient) */}
            <div
              className="absolute"
              style={{
                width: 15, height: 30, top: 6,
                background: "linear-gradient(180deg, rgba(6,182,212,0.50) 0%, rgba(6,182,212,0.22) 55%, transparent 100%)",
                borderRadius: "50%",
                opacity: 0.85,
              }}
            />
            {/* Outer plume — violet diffuse */}
            <div
              className="absolute"
              style={{
                width: 28, height: 42, top: 8,
                background: "linear-gradient(180deg, rgba(6,182,212,0.18) 0%, rgba(139,92,246,0.12) 55%, transparent 100%)",
                borderRadius: "50%",
                opacity: 0.70,
              }}
            />
          </div>
        </div>

        {/* Launch pad glow — radial gradient, no filter:blur */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full"
          style={{
            width: 50, height: 6,
            background: "radial-gradient(ellipse, rgba(6,182,212,0.30) 0%, rgba(139,92,246,0.10) 55%, transparent 100%)",
          }}
        />
      </div>

      {/* Text */}
      <div className="text-center sm:text-left">
        <p className="text-white text-sm font-semibold mb-1.5 leading-snug">
          From local AI agents to future intelligent systems —
          <span className="text-cyan-400"> the journey starts here.</span>
        </p>
        <p className="text-slate-500 text-xs leading-relaxed max-w-xs">
          Every tool built today is a foundation for the intelligent systems of tomorrow.
          Intelliyah is the launchpad.
        </p>
      </div>
    </div>
  );
}
