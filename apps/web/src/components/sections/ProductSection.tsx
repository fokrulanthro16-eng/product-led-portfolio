import Image from "next/image";
import { Zap, Lightbulb, Database, Server, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import GlowCard from "@/components/ui/GlowCard";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { products } from "@/config/projects";

const productIcons = [Zap, Lightbulb, Database, Server];

const badgeColorMap: Record<string, string> = {
  "Core Product": "text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
  "Flagship Feature": "text-violet-400 bg-violet-500/10 border-violet-500/25",
  "Coming Soon": "text-slate-400 bg-slate-700/40 border-slate-600/30",
};

export default function ProductSection() {
  return (
    <section id="products" className="py-28 bg-slate-950 relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
      <div className="absolute inset-0 glow-blob-violet opacity-20 pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="The Ecosystem"
          title="Intelliyah AI"
          titleAccent="Products"
          subtitle="A growing suite of tools built on a single principle: AI should be accessible, private, and genuinely useful."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product, idx) => {
            const Icon = productIcons[idx] ?? Zap;
            const badgeClass = product.badge ? badgeColorMap[product.badge] : null;

            return (
              <GlowCard
                key={product.title}
                glow={idx % 2 === 0 ? "cyan" : "violet"}
                padding="p-8"
                className="group flex flex-col gap-5"
              >
                <div className="flex items-start justify-between">
                  {product.title === "Intelliyah AI" ? (
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-cyan-500/20 bg-slate-900 group-hover:border-cyan-500/40 transition-colors">
                      <Image
                        src="/images/intelliyash-logo.jpeg"
                        alt="Intelliyah AI"
                        fill
                        style={{ objectFit: "contain" }}
                        unoptimized
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-700 border border-white/8 flex items-center justify-center group-hover:border-cyan-500/20 transition-colors">
                      <Icon className="w-6 h-6 text-cyan-400" />
                    </div>
                  )}
                  {product.badge && badgeClass && (
                    <span className={`text-xs font-medium px-3 py-1 rounded-full border ${badgeClass}`}>
                      {product.badge}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-2">{product.title}</h3>
                  <p className="text-cyan-400 text-sm font-medium mb-3">{product.description}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{product.detail}</p>
                </div>
                <div className="pt-2 border-t border-white/5">
                  <PrimaryButton href="/intelliyah" variant="ghost" size="sm">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </PrimaryButton>
                </div>
              </GlowCard>
            );
          })}
        </div>

        {/* CTA row */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <PrimaryButton href="/intelliyah" variant="primary" size="lg">
            <Zap className="w-4 h-4" />
            Explore the Full Platform
          </PrimaryButton>
          <PrimaryButton href="/dashboard" variant="secondary" size="lg">
            Preview Dashboard
          </PrimaryButton>
        </div>
      </Container>
    </section>
  );
}
