import Image from "next/image";
import { ArrowRight, GitBranch, MapPin, Zap } from "lucide-react";
import Container from "@/components/ui/Container";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { siteConfig } from "@/config/site";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-slate-950 overflow-hidden hero-grid pt-16">
      {/* Glow blobs */}
      <div className="absolute top-1/4 -left-32 w-[400px] h-[400px] glow-blob-cyan rounded-full pointer-events-none opacity-60" />
      <div className="absolute bottom-1/4 -right-32 w-[350px] h-[350px] glow-blob-violet rounded-full pointer-events-none opacity-50" />

      <Container className="relative z-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          {/* Portrait — top on mobile, right on desktop */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative lg:-mt-10">
              {/* Ambient glow layer */}
              <div className="absolute inset-0 rounded-full bg-cyan-400/8 blur-xl scale-[1.2] pointer-events-none" />

              {/* Gradient ring — GitHub-style, subtle */}
              <div
                className="relative rounded-full"
                style={{
                  padding: "2.5px",
                  background: "linear-gradient(135deg, rgba(34,211,238,0.35) 0%, rgba(148,163,184,0.15) 50%, rgba(139,92,246,0.2) 100%)",
                  boxShadow: "0 0 40px rgba(6,182,212,0.16), 0 0 80px rgba(6,182,212,0.06)",
                }}
              >
                <div className="relative rounded-full overflow-hidden bg-slate-900 w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] lg:w-[320px] lg:h-[320px] xl:w-[340px] xl:h-[340px]">
                  <Image
                    src="/images/fokrul-islam.png"
                    alt="Fokrul Islam"
                    fill
                    style={{ objectFit: "cover", objectPosition: "center 8%" }}
                    unoptimized
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Text content — bottom on mobile, left on desktop */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/25 bg-cyan-500/5 text-cyan-400 text-xs font-medium tracking-wide mb-7">
              <MapPin className="w-3 h-3" />
              Bangladesh &nbsp;·&nbsp; Open for AI Projects
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold text-white leading-none tracking-wider lg:whitespace-nowrap mb-4">
              FOKRUL ISLAM
            </h1>

            {/* Role */}
            <p className="text-xl sm:text-2xl font-semibold mb-3">
              <span className="text-slate-400">AI Engineer</span>
              <span className="text-slate-700 mx-3">·</span>
              <span className="text-gradient-cyan">Multimodal AI & Agents</span>
            </p>

            {/* Mission tagline */}
            <p className="text-slate-400 text-sm md:text-base italic mb-6 max-w-xl mx-auto lg:mx-0 border-l-2 border-cyan-500/30 pl-3">
              Human-centric AI systems, local-first agents, and future intelligent infrastructure.
            </p>

            {/* Description */}
            <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-lg lg:max-w-md mb-10">
              Building AI systems that run privately, reason deeply, and remain under full human
              control — no cloud lock-in, no black boxes.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-12">
              <PrimaryButton href="/intelliyah" variant="primary" size="lg">
                <Zap className="w-4 h-4" />
                Explore Intelliyah AI
              </PrimaryButton>
              <PrimaryButton
                href={siteConfig.contact.github}
                variant="secondary"
                size="lg"
                external
              >
                <GitBranch className="w-4 h-4" />
                View GitHub
              </PrimaryButton>
              <PrimaryButton href="/#contact" variant="ghost" size="lg">
                Contact Me
                <ArrowRight className="w-4 h-4" />
              </PrimaryButton>
            </div>

            {/* Product teaser pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span>No API key required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                <span>Local-first by design</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
                <span>Zero cloud lock-in</span>
              </div>
            </div>
          </div>

        </div>
      </Container>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </section>
  );
}
