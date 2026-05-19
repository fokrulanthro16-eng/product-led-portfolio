// Decorative background layer — place inside a `relative overflow-hidden` parent.
// Reduced to 6 particles + 2 slow orbit rings. All motion is CSS transform/opacity
// only and respects prefers-reduced-motion via globals.css utilities.

// Hardcoded positions avoid hydration mismatches (no Math.random on server).
const particles = [
  { x: "8%",  y: "14%", size: 2,   delay: "0s",    color: "rgba(6,182,212,0.45)"   },
  { x: "32%", y: "75%", size: 1.5, delay: "1.3s",  color: "rgba(139,92,246,0.40)"  },
  { x: "60%", y: "20%", size: 2.5, delay: "0.6s",  color: "rgba(236,72,153,0.35)"  },
  { x: "78%", y: "63%", size: 2,   delay: "2.1s",  color: "rgba(6,182,212,0.40)"   },
  { x: "90%", y: "33%", size: 1.5, delay: "1.6s",  color: "rgba(139,92,246,0.45)"  },
  { x: "45%", y: "88%", size: 2,   delay: "0.3s",  color: "rgba(6,182,212,0.35)"   },
];

// 2 orbit rings (down from 4), much slower durations
const orbitRings = [
  { cx: "14%", cy: "28%", size: 88,  border: "rgba(6,182,212,0.08)",  duration: "26s", reverse: false },
  { cx: "84%", cy: "68%", size: 128, border: "rgba(139,92,246,0.07)", duration: "34s", reverse: true  },
];

export default function MagicGrid() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Orbit rings */}
      {orbitRings.map((ring, i) => (
        <div
          key={i}
          className={ring.reverse ? "animate-orbit-rev" : "animate-orbit-slow"}
          style={{
            position: "absolute",
            left: ring.cx,
            top: ring.cy,
            width: ring.size,
            height: ring.size,
            marginLeft: -(ring.size / 2),
            marginTop: -(ring.size / 2),
            borderRadius: "50%",
            border: `1px solid ${ring.border}`,
            animationDuration: ring.duration,
          }}
        >
          {/* Orbit node dot */}
          <div
            style={{
              position: "absolute",
              top: -2,
              left: "50%",
              transform: "translateX(-50%)",
              width: 3,
              height: 3,
              borderRadius: "50%",
              background: ring.border.replace("0.08", "0.65").replace("0.07", "0.60"),
            }}
          />
        </div>
      ))}

      {/* Floating particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full animate-pulse-slow"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            background: p.color,
            animationDelay: p.delay,
          }}
        />
      ))}

      {/* Corner accent lines */}
      <div className="absolute top-0 left-0"    style={{ width: 120, height: 1, background: "linear-gradient(90deg,  rgba(6,182,212,0.15),  transparent)" }} />
      <div className="absolute top-0 right-0"   style={{ width: 120, height: 1, background: "linear-gradient(270deg, rgba(139,92,246,0.12), transparent)" }} />
      <div className="absolute bottom-0 left-0" style={{ width: 80,  height: 1, background: "linear-gradient(90deg,  rgba(139,92,246,0.10), transparent)" }} />
      <div className="absolute bottom-0 right-0"style={{ width: 80,  height: 1, background: "linear-gradient(270deg, rgba(6,182,212,0.10),  transparent)" }} />
    </div>
  );
}
