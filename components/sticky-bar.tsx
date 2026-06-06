import { CTAButton } from "@/components/cta-button"

export function StickyBar() {
  return (
    <div className="sticky top-0 z-50 border-b border-primary/30 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
        <p className="font-heading text-sm font-bold uppercase tracking-wide text-white sm:text-base">
          Elite Figurinhas <span className="text-gold-gradient">2026</span>
        </p>
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-muted-foreground sm:inline">
            <span className="text-destructive line-through">R$ 40</span>{" "}
            <span className="font-bold text-primary">R$ 10,00</span>
          </span>
          <CTAButton>Comprar Agora</CTAButton>
        </div>
      </div>
    </div>
  )
}
