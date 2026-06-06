import { ShieldCheck } from "lucide-react"

export function Guarantee() {
  return (
    <section className="border-y border-border/60 py-16">
      <div className="mx-auto max-w-3xl px-5">
        <div className="flex flex-col items-center gap-5 rounded-2xl border border-primary/30 bg-card p-8 text-center sm:flex-row sm:text-left">
          <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
            <ShieldCheck className="h-10 w-10" />
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white">
              Garantia de 7 dias
            </h2>
            <p className="mt-2 text-pretty text-muted-foreground">
              Compre com total segurança. Se você não ficar satisfeito, devolvemos 100% do
              seu dinheiro em até 7 dias — sem complicação e sem perguntas.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
