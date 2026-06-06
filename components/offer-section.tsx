import { CTAButton } from "@/components/cta-button"
import { Lock, Zap } from "lucide-react"

export function OfferSection() {
  return (
    <section id="oferta" className="py-16">
      <div className="mx-auto max-w-3xl px-5">
        <div className="relative overflow-hidden rounded-3xl border border-primary/40 bg-card p-8 text-center gold-glow sm:p-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1a1f3a]">
            ★ Oferta Especial ★
          </div>

          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
            Elite Figurinhas 2026
          </h2>
          <p className="mt-1 text-sm uppercase tracking-[0.2em] text-primary/90">Coleção Premium Digital</p>

          <div className="mt-6 flex flex-col items-center justify-center gap-1">
            <span className="text-base text-muted-foreground">
              De <span className="font-semibold text-destructive line-through">R$ 40,00</span>
            </span>
            <span className="text-sm uppercase tracking-widest text-muted-foreground">Por apenas</span>
            <div className="flex items-start justify-center">
              <span className="mt-2 font-heading text-2xl font-bold text-gold-gradient">R$</span>
              <span className="font-heading text-6xl font-bold leading-none text-gold-gradient sm:text-7xl">10</span>
              <span className="mt-2 font-heading text-2xl font-bold text-gold-gradient">,00</span>
            </div>
          </div>

          <div className="mt-8">
            <CTAButton size="lg" pulse className="w-full sm:w-auto">
              Quero Receber Meu PDF
            </CTAButton>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-primary" /> Compra 100% segura
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-primary" /> Acesso imediato após a compra
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
