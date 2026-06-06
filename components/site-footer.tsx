import { CTAButton } from "@/components/cta-button"

export function SiteFooter() {
  return (
    <footer className="bg-secondary/30">
      <div className="stadium-bg border-b border-border/60 py-12">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-balance text-white sm:text-3xl">
            Garanta sua <span className="text-gold-gradient">coleção</span> por apenas R$ 10,00
          </h2>
          <p className="mt-3 text-muted-foreground">Oferta por tempo limitado · Entrega imediata em PDF</p>
          <div className="mt-6">
            <CTAButton size="lg" pulse>
              Quero Receber Meu PDF
            </CTAButton>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <p className="font-heading text-lg font-bold uppercase tracking-wide text-white">
              Elite Figurinhas <span className="text-gold-gradient">2026</span>
            </p>
            <p className="text-sm text-muted-foreground">Coleção Premium Digital · Copa do Mundo 2026</p>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <a href="#como-funciona" className="hover:text-primary">Como funciona</a>
            <a href="#o-que-recebe" className="hover:text-primary">O que recebe</a>
            <a href="#faq" className="hover:text-primary">FAQ</a>
            <a href="#oferta" className="hover:text-primary">Comprar</a>
          </nav>
        </div>

        <div className="mt-8 border-t border-border/60 pt-6 text-center text-xs leading-relaxed text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Elite Figurinhas 2026. Todos os direitos reservados. Produto digital
            independente, sem vínculo oficial com a FIFA.
          </p>
          <p className="mt-2">Compra 100% segura · Dados protegidos · Garantia de 7 dias.</p>
        </div>
      </div>
    </footer>
  )
}
