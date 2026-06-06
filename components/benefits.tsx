import { FileText, Zap, Printer, ShieldCheck, Globe, Trophy, Star, Layers } from "lucide-react"

const benefits = [
  { icon: FileText, title: "Arquivos em PDF", desc: "Receba tudo organizado em PDF de alta resolução." },
  { icon: Zap, title: "Entrega Imediata", desc: "Acesso liberado na hora após a confirmação." },
  { icon: Printer, title: "Pronto para Imprimir", desc: "Basta abrir, imprimir e recortar suas figurinhas." },
  { icon: ShieldCheck, title: "Alta Qualidade", desc: "Imagens nítidas, fiéis às figurinhas oficiais." },
  { icon: Trophy, title: "Todas as Seleções", desc: "Todas as seleções classificadas para a Copa 2026." },
  { icon: Layers, title: "Organizado por Grupos", desc: "Separado por seleções e grupos para facilitar." },
  { icon: Globe, title: "Escudos e Bandeiras", desc: "Inclui bandeiras e escudos em alta definição." },
  { icon: Star, title: "Imprima Quantas Quiser", desc: "Sem limites: reimprima sempre que precisar." },
]

export function Benefits() {
  return (
    <section className="border-b border-border/60 py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-balance sm:text-4xl">
            Por que escolher a <span className="text-gold-gradient">Coleção Premium</span>
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground">
            Tudo o que você precisa para montar o álbum dos seus sonhos da Copa 2026.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="rounded-xl border border-border/70 bg-card p-5 transition-colors hover:border-primary/50"
            >
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <b.icon className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-semibold uppercase tracking-wide text-white">{b.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
