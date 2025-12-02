import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { InterestsSection } from "@/components/interests-section"
import { FunFactsSection } from "@/components/fun-facts-section"
import { FavoritesSection } from "@/components/favorites-section"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <InterestsSection />
      <FunFactsSection />
      <FavoritesSection />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
