import Link from "next/link"
import { cn } from "@/lib/utils"
import { LINK_COMPRA } from "@/lib/config"

interface CTAButtonProps {
  children: React.ReactNode
  className?: string
  size?: "default" | "lg"
  pulse?: boolean
  href?: string
}

export function CTAButton({ children, className, size = "default", pulse = false, href }: CTAButtonProps) {
  // Se o link de compra já foi configurado em lib/config.ts, usa ele.
  // Enquanto estiver como "LINK_AQUI", o botão rola até a seção de oferta.
  const isConfigured = LINK_COMPRA && LINK_COMPRA !== "LINK_AQUI"
  const destino = href ?? (isConfigured ? LINK_COMPRA : "#oferta")
  const externo = isConfigured && destino.startsWith("http")

  return (
    <Link
      href={destino}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "bg-gold-gradient inline-flex items-center justify-center gap-2 rounded-full font-heading font-bold uppercase tracking-wide text-[#1a1f3a] transition-transform hover:scale-[1.03]",
        size === "lg" ? "px-8 py-4 text-lg sm:text-xl" : "px-6 py-3 text-base",
        pulse && "animate-pulse-cta",
        className,
      )}
    >
      {children}
    </Link>
  )
}
