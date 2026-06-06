// Galeria de exemplos com as figurinhas reais da coleção.
const galleryItems: { src: string; label: string }[] = [
  { src: "/figurinhas/argentina.jpg", label: "Argentina" },
  { src: "/figurinhas/alemanha.jpg", label: "Alemanha" },
  { src: "/figurinhas/holanda.jpg", label: "Holanda" },
  { src: "/figurinhas/croacia.jpg", label: "Croácia" },
  { src: "/figurinhas/japao.jpg", label: "Japão" },
  { src: "/figurinhas/coreia-do-sul.jpg", label: "Coreia do Sul" },
  { src: "/figurinhas/egito.jpg", label: "Egito" },
  { src: "/figurinhas/equador.jpg", label: "Equador" },
  { src: "/figurinhas/austria.jpg", label: "Áustria" },
  { src: "/figurinhas/cabo-verde.jpg", label: "Cabo Verde" },
  { src: "/figurinhas/republica-checa.jpg", label: "República Checa" },
  { src: "/figurinhas/curacao.jpg", label: "Curaçao" },
]

export function Gallery() {
  return (
    <section id="galeria" className="border-b border-border/60 py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-balance sm:text-4xl">
            Galeria de <span className="text-gold-gradient">Exemplos</span>
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground">
            Veja a qualidade real das figurinhas e a riqueza de detalhes de cada seleção.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-xl border border-border/70 bg-card"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src || "/placeholder.svg"}
                alt={`Figurinhas da seleção: ${item.label}`}
                className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d1226]/90 to-transparent p-3">
                <span className="font-heading text-sm font-bold uppercase tracking-wide text-white">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          E muito mais: <span className="font-semibold text-primary">todas as seleções da Copa 2026</span> inclusas na
          coleção.
        </p>
      </div>
    </section>
  )
}
