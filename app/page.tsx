import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ModulesGrid } from "@/components/modules-grid"
import { FeaturesSection } from "@/components/features-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <ModulesGrid />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  )
}
