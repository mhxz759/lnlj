import Image from "next/image"
import { CTAButton } from "@/components/cta-button"
import { ShieldCheck, Zap, FileText } from "lucide-react"

export function Hero() {
  return (
    <section className="stadium-bg relative overflow-hidden border-b border-border/60">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:py-16 lg:grid-cols-2 lg:py-20">
        {/* Texto */}
        <div className="order-2 lg:order-1">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <Zap className="h-3.5 w-3.5" />
            FIFA World Cup 2026 · 100% Digital
          </div>

          <h1 className="font-heading text-4xl font-bold uppercase leading-[0.95] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            <span className="text-white">Elite</span>{" "}
            <span className="text-gold-gradient">Figurinhas</span>{" "}
            <span className="text-gold-gradient">2026</span>
          </h1>
          <p className="mt-2 font-heading text-base font-semibold uppercase tracking-[0.2em] text-primary/90">
            Coleção Premium Digital
          </p>

          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Complete seu álbum da Copa do Mundo 2026 com figurinhas em alta
            qualidade,{" "}
            <span className="font-semibold text-white">prontas para impressão!</span>
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CTAButton size="lg" pulse>
              Comprar Agora
            </CTAButton>
            <span className="text-sm text-muted-foreground">Receba seu PDF na hora!</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" /> Arquivos em PDF
            </span>
            <span className="inline-flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary" /> Entrega imediata
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" /> Compra segura
            </span>
          </div>
        </div>

        {/* Imagem do produto (banner editável) */}
        <div className="order-1 lg:order-2">
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 gold-glow">
            <Image
              src="/banner-hero.png"
              alt="Capa do álbum Elite Figurinhas 2026 com mockup, troféu da Copa e figurinhas dos jogadores"
              width={1536}
              height={1024}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
