import { FileText } from "lucide-react"

const tips = [
  "Passo a passo completo para impressão profissional",
  "Configurações ideais de tamanho e qualidade",
  "Dicas para imprimir em papel adesivo fotográfico",
  "Como recortar e montar as figurinhas perfeitamente",
]

export function InstructionsHighlight() {
  return (
    <section className="border-b border-border/60 py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-8 rounded-2xl border border-primary/30 bg-card p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              <FileText className="h-3.5 w-3.5" />
              Bônus incluso
            </div>
            <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-balance sm:text-3xl">
              Arquivo de <span className="text-gold-gradient">instruções para impressão</span>
            </h2>
            <p className="mt-3 text-pretty text-muted-foreground">
              Você recebe um guia completo explicando como imprimir suas figurinhas com
              qualidade profissional — sem erros e sem desperdício.
            </p>
            <ul className="mt-5 grid gap-2.5">
              {tips.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm text-white/90">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Imagem real do guia de impressão */}
          <div className="overflow-hidden rounded-xl border border-primary/30 bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/guia-de-impressao.png"
              alt="Guia de impressão e montagem das figurinhas: configurações de impressão, papel recomendado e dicas de corte"
              className="h-auto w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
