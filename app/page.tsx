import { Navbar } from "@/components/landing/navbar"
import { HeroSection } from "@/components/landing/hero-section"
import { AboutSection } from "@/components/landing/about-section"
import { CatalogSection } from "@/components/landing/catalog-section"
import { AdvantagesSection } from "@/components/landing/advantages-section"
import { GallerySection } from "@/components/landing/gallery-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { CtaSection } from "@/components/landing/cta-section"
import { ProcessSection } from "@/components/landing/process-section"
import { ContactSection } from "@/components/landing/contact-section"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CatalogSection />
        <AdvantagesSection />
        <GallerySection />
        <TestimonialsSection />
        <CtaSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
