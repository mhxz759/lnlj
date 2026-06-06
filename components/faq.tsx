"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    q: "O produto é físico ou digital?",
    a: "É 100% digital. Você recebe arquivos em PDF para baixar e imprimir quando quiser. Nada é enviado pelos Correios.",
  },
  {
    q: "Quando recebo os arquivos?",
    a: "A entrega é imediata. Assim que o pagamento é confirmado, o acesso ao PDF é liberado na hora.",
  },
  {
    q: "Em qual papel devo imprimir?",
    a: "Recomendamos papel adesivo fotográfico para o melhor resultado, mas você pode imprimir em qualquer papel. Enviamos um guia completo de impressão.",
  },
  {
    q: "Posso imprimir mais de uma vez?",
    a: "Sim! A impressão é ilimitada. Você pode reimprimir suas figurinhas quantas vezes quiser.",
  },
  {
    q: "As figurinhas são de todas as seleções?",
    a: "Sim, a coleção inclui todas as seleções classificadas para a Copa do Mundo 2026, organizadas por grupos.",
  },
  {
    q: "E se eu não gostar?",
    a: "Você tem garantia de 7 dias. Se não ficar satisfeito, devolvemos 100% do seu dinheiro.",
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="border-b border-border/60 py-16">
      <div className="mx-auto max-w-3xl px-5">
        <div className="mb-10 text-center">
          <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-balance sm:text-4xl">
            Perguntas <span className="text-gold-gradient">Frequentes</span>
          </h2>
        </div>

        <div className="grid gap-3">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={i} className="overflow-hidden rounded-xl border border-border/70 bg-card">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-base font-semibold uppercase tracking-wide text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={cn("h-5 w-5 flex-shrink-0 text-primary transition-transform", isOpen && "rotate-180")}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
