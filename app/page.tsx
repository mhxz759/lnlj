import { StickyBar } from "@/components/sticky-bar"
import { Hero } from "@/components/hero"
import { Benefits } from "@/components/benefits"
import { Gallery } from "@/components/gallery"
import { HowItWorks } from "@/components/how-it-works"
import { WhatYouGet } from "@/components/what-you-get"
import { InstructionsHighlight } from "@/components/instructions-highlight"
import { OfferSection } from "@/components/offer-section"
import { Guarantee } from "@/components/guarantee"
import { FAQ } from "@/components/faq"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <StickyBar />
      <Hero />
      <Benefits />
      <Gallery />
      <HowItWorks />
      <WhatYouGet />
      <InstructionsHighlight />
      <OfferSection />
      <Guarantee />
      <FAQ />
      <SiteFooter />
    </main>
  )
}
