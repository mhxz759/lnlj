import { ShoppingCart, Download, Printer } from "lucide-react"

const steps = [
  {
    icon: ShoppingCart,
    title: "1. Faça a compra",
    desc: "Clique no botão, finalize o pagamento de forma 100% segura.",
  },
  {
    icon: Download,
    title: "2. Receba o PDF na hora",
    desc: "O acesso aos arquivos é liberado imediatamente após a compra.",
  },
  {
    icon: Printer,
    title: "3. Imprima e monte",
    desc: "Siga o guia de impressão e monte seu álbum quando quiser.",
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="border-b border-border/60 py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-balance sm:text-4xl">
            Como <span className="text-gold-gradient">Funciona</span>
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground">
            Em 3 passos simples você já está montando seu álbum.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.title} className="relative rounded-xl border border-border/70 bg-card p-6 text-center">
              <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-[#1a1f3a]">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-lg font-semibold uppercase tracking-wide text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
