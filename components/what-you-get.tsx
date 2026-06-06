import { CTAButton } from "@/components/cta-button"
import { Check } from "lucide-react"

const included = [
  "Todas as seleções classificadas para a Copa 2026",
  "Figurinhas dos craques em alta qualidade",
  "Escudos e bandeiras de todas as seleções",
  "Coleção organizada por seleções e grupos",
  "Arquivos em PDF prontos para imprimir",
  "Arquivo de instruções para impressão perfeita",
  "Compatível com papel adesivo fotográfico",
  "Acesso imediato e impressão ilimitada",
]

export function WhatYouGet() {
  return (
    <section id="o-que-recebe" className="border-b border-border/60 py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-balance sm:text-4xl">
              O que você <span className="text-gold-gradient">recebe</span>
            </h2>
            <p className="mt-3 text-pretty text-muted-foreground">
              Um pacote digital completo para você não deixar nenhuma figurinha de fora.
            </p>
            <div className="mt-7">
              <CTAButton size="lg">Garantir por R$ 10,00</CTAButton>
            </div>
          </div>

          <ul className="grid gap-3 rounded-2xl border border-border/70 bg-card p-6">
            {included.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm leading-relaxed text-white/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
